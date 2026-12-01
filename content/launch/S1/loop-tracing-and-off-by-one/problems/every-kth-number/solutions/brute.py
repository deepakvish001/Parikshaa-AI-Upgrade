# Walks the whole row, sapling 1 to sapling n, and keeps every sapling whose number is divisible by k.
# It looks at all n saplings instead of jumping by k, so it does more work, but each step is simple.
import sys

data = sys.stdin.read().split()
n = int(data[0])
k = int(data[1])
picked = []
s = 1
while s <= n:
    if s % k == 0:
        picked.append(str(s))
    s += 1
print(" ".join(picked))
