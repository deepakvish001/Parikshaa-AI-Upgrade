from __future__ import annotations
import sys
from math import gcd

data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:n + 1]]
total = 0
for r in range(n):
    g = 0
    for l in range(r, -1, -1):
        g = gcd(g, a[l])
        if g < r - l + 1:
            break
        if g == r - l + 1:
            total += 1
print(total)
