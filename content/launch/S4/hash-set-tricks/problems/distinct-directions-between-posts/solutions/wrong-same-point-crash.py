import sys
from math import gcd

# Bug: forgets that 2 posts can stand at 1 point. Then dx = dy = 0, the gcd is 0, and the
# division by it crashes with ZeroDivisionError.
data = sys.stdin.buffer.read().split()
n = int(data[0])
xs = [int(v) for v in data[1:1 + 2 * n:2]]
ys = [int(v) for v in data[2:2 + 2 * n:2]]
seen = set()
for i in range(n):
    for j in range(i + 1, n):
        dx, dy = xs[j] - xs[i], ys[j] - ys[i]
        g = gcd(dx, dy)
        dx, dy = dx // g, dy // g
        if dx < 0 or (dx == 0 and dy < 0):
            dx, dy = -dx, -dy
        seen.add((dx, dy))
print(len(seen))
