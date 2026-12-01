import sys
from math import gcd

# Bug: also fixes the sign, so (dx, dy) and (-dx, -dy) get the same key. That counts every stall
# on the whole line through the tower, including the side the searchlight does not face.
data = sys.stdin.buffer.read().split()
n = int(data[0])
cnt = {}
best = 0
for i in range(n):
    x, y = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    g = gcd(x, y)
    dx, dy = x // g, y // g
    if dx < 0 or (dx == 0 and dy < 0):
        dx, dy = -dx, -dy
    cnt[(dx, dy)] = cnt.get((dx, dy), 0) + 1
    best = max(best, cnt[(dx, dy)])
print(best)
