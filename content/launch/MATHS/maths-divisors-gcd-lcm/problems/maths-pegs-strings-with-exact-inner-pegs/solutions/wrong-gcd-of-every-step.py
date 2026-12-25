import sys
from math import gcd

w, h, k = map(int, sys.stdin.read().split())
g = k + 1
total = 0
if g <= w:
    total += (h + 1) * (w + 1 - g)
if g <= h:
    total += (w + 1) * (h + 1 - g)
for dx in range(1, w + 1):
    for dy in range(1, h + 1):
        if gcd(dx, dy) == g:
            total += 2 * (w + 1 - dx) * (h + 1 - dy)
print(total % 1000000007)
