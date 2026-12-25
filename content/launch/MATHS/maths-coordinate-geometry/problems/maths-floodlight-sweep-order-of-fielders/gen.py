import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
lim = 5 * 10**8
ox, oy = rng.randint(-3, 3), rng.randint(-3, 3)
sx, sy = 0, 0
while (sx, sy) == (0, 0):
    sx, sy = rng.randint(-3, 3), rng.randint(-3, 3)
v = []
if kind == "small":
    while len(v) < n:
        d = (rng.randint(-4, 4), rng.randint(-4, 4))
        if d != (0, 0):
            v.append(d)
elif kind == "line":
    for _ in range(n):
        t = rng.choice([-1, 1]) * rng.randint(1, 5)
        v.append((sx * t, sy * t))
elif kind == "close":
    ox, oy, sx, sy = 0, 0, rng.choice([0, -1, 1]), rng.choice([1, -1])
    m = lim - 10
    pool = []
    for t in range(6):
        pool += [(m - t, m - t - 1), (-(m - t), -(m - t - 1)), (-(m - t - 1), m - t)]
    v = [rng.choice(pool) for _ in range(n)]
else:
    ox, oy = rng.randint(-lim, lim), rng.randint(-lim, lim)
    sx, sy = rng.randint(-(10**9), 10**9), rng.randint(1, 10**9)
    while len(v) < n:
        a, b = rng.randint(-lim, lim), rng.randint(-lim, lim)
        if (a, b) != (ox, oy):
            v.append((a - ox, b - oy))
print(n)
print(ox, oy, sx, sy)
for a, b in v:
    print(a + ox, b + oy)
