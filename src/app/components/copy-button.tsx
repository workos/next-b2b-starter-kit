'use client';
import { useState, ReactNode } from 'react';
import { Box, Button, Tooltip } from '@radix-ui/themes';
import { CheckIcon, CopyIcon } from '@radix-ui/react-icons';
import { useTheme } from '@/lib/next-themes';
import { useIsHydrated } from '@/lib/use-is-hydrated';

export default function CopyButton({ children, copyValue }: { children: ReactNode; copyValue: string }) {
  const [copied, setCopied] = useState(false);
  const { resolvedTheme } = useTheme();
  const isHydrated = useIsHydrated();

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(copyValue);
      setCopied(true);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const color: 'gray' | 'blue' = isHydrated ? (resolvedTheme === 'dark' ? 'gray' : 'blue') : 'blue';

  return (
    <Box>
      <Button variant="surface" color={color} size="3" onClick={copyToClipboard} style={{ cursor: 'pointer' }}>
        {children}
        <Tooltip content={copied ? 'Copied' : 'Copy'}>{copied ? <CheckIcon /> : <CopyIcon />}</Tooltip>
      </Button>
    </Box>
  );
}
