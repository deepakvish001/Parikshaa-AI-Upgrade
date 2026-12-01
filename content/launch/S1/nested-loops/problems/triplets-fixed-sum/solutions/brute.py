# 3 loops, one for each crate, in the order a < b < c, and a check of the sum.
import sys

n, s = (int(x) for x in sys.stdin.read().split()[:2])
count = 0
for a in range(1, n + 1):
    for b in range(a + 1, n + 1):
        for c in range(b + 1, n + 1):
            if a + b + c == s:
                count += 1
print(count)
