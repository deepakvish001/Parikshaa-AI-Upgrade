import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
n, kind = A[1], A[2]
B = 10**9


def emit(pts):
    pts = list(dict.fromkeys(pts))
    while len(pts) < 2:
        pts.append((pts[0][0] + 7, pts[0][1] + 3))
    rng.shuffle(pts)
    print(len(pts))
    for x, y in pts:
        print(x, y)


pts = []
if kind == "small":
    for _ in range(n):
        pts.append((rng.randint(0, 6), rng.randint(0, 6)))
elif kind == "line":
    dx, dy = rng.choice([(1, 0), (0, 1), (2, 3), (3, -1)])
    for _ in range(n):
        k = rng.randint(-12, 12)
        pts.append((k * dx, k * dy))
elif kind == "rect":
    W, Hh = rng.choice([12, 24, 30]), rng.choice([12, 18, 20])
    pts = [(0, 0), (W, 0), (W, Hh), (0, Hh)]
    for _ in range(n):
        side = rng.randrange(5)
        if side == 0:
            pts.append((rng.randrange(0, W + 1), 0))
        elif side == 1:
            pts.append((rng.randrange(0, W + 1, 2), Hh))
        elif side == 2:
            pts.append((0, rng.randrange(0, Hh + 1, 3)))
        elif side == 3:
            pts.append((W, rng.randrange(0, Hh + 1)))
        else:
            pts.append((rng.randint(1, W - 1), rng.randint(1, Hh - 1)))
elif kind == "slant":
    L = 60
    pts = [(0, 0), (2 * L, L), (-L, L)]
    for _ in range(n):
        a, b = rng.sample(pts[:3], 2)
        k = rng.randrange(0, 11) * rng.choice([6, 6, 5, 4])
        k = min(k, L)
        pts.append((a[0] + (b[0] - a[0]) // L * k, a[1] + (b[1] - a[1]) // L * k))
elif kind == "bigbox":
    pts = [(-B, -B), (B, -B), (B, B), (-B, B)]
    for _ in range(n - 4):
        v = -B + 500000000 * rng.randint(0, 4)
        pts.append(rng.choice([(v, -B), (B, v), (v, B), (-B, v)]))
    for _ in range(min(n, 3)):
        pts.append((rng.randint(-5, 5), rng.randint(-5, 5)))
elif kind == "bigprime":
    pts = [(-B, -B), (B, -B + 1), (B - 1, B), (-B + 2, B - 3)]
    pts += [(rng.randint(-1000, 1000), rng.randint(-1000, 1000)) for _ in range(n - 4)]
elif kind == "bigline":
    step = 2 * B // 60000
    pts = [(-B + step * k, -B + step * k) for k in rng.sample(range(0, 60001, 2), n - 2)]
    pts += [(-B, -B), (-B + step * 60000, -B + step * 60000)]
elif kind == "sides":
    pts = [(-B, -B), (B, -B), (B, B), (-B, B)]
    per = (n - 4) // 4
    for s in range(4):
        for k in rng.sample(range(1, 100000), per):
            v = -B + 20000 * k
            pts.append([(v, -B), (B, v), (v, B), (-B, v)][s])
elif kind == "arc":
    half = (n + 1) // 2
    for i in range(half):
        x = i - half // 2
        pts.append((x * 100, x * x * 4 - B))
        pts.append((x * 100 + 37, B - x * x * 4))
    pts = pts[:n]
elif kind == "random":
    pts = [(rng.randint(-B, B), rng.randint(-B, B)) for _ in range(n)]
elif kind == "grid":
    side = int(n**0.5)
    pts = [(i * 6, j * 6) for i in range(side) for j in range(side) if (i * 7 + j * 3) % 5 or i % (side - 1) == 0]
emit(pts)
