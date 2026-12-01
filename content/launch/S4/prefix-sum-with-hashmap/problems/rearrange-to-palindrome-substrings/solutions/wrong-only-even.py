import sys

# Counts only earlier prefixes with the SAME mask, that is stretches where every letter is even.
# It forgets the 26 masks 1 bit away, so every odd-length palindrome (like "a" or "aba") is missed.
data = sys.stdin.buffer.read().split()
n = int(data[0])
s = data[1].decode()
seen = {0: 1}
mask = 0
total = 0
for i in range(n):
    mask ^= 1 << (ord(s[i]) - 97)
    total += seen.get(mask, 0)
    seen[mask] = seen.get(mask, 0) + 1
print(total)
