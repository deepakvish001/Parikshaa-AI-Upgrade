import sys

# Brute force: every mask 1 .. 2^n - 1 picks the letters of its set bits, in index order.
s = sys.stdin.read().split()[0]
n = len(s)
words = set()
for m in range(1, 1 << n):
    words.add("".join(s[i] for i in range(n) if m >> i & 1))
out = sorted(words)
out.append(str(len(out)))
print("\n".join(out))
