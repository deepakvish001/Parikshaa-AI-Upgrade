import sys
from math import gcd

# Bug: reduces by the gcd but never fixes the sign, so (1, 2) and (-1, -2) count as 2 directions,
# although a wire from A to B and a wire from B to A run along the same line.
data = sys.stdin.buffer.read().split()
n = int(data[0])
xs = [int(v) for v in data[1:1 + 2 * n:2]]
ys = [int(v) for v in data[2:2 + 2 * n:2]]
seen = set()
for i in range(n):
    for j in range(i + 1, n):
        dx, dy = xs[j] - xs[i], ys[j] - ys[i]
        g = gcd(dx, dy)
        if g == 0:
            continue
        seen.add((dx // g, dy // g))
print(len(seen))
