import sys

# Brute force: find each letter in the written-out alphabet (both cases).
SMALL = "abcdefghijklmnopqrstuvwxyz"
CAPS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
s = sys.stdin.readline().strip()
res = []
for c in s:
    if c in SMALL:
        res.append(SMALL.index(c) + 1)
    else:
        res.append(CAPS.index(c) + 1)
print(" ".join(map(str, res)))
