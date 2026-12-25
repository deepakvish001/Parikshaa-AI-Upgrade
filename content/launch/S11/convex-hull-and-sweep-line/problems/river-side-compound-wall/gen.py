import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
n, kind = A[1], A[2]
B = 10**7


def emit(pts):
    pts = list(dict.fromkeys(pts))
    while len(pts) < 2:
        pts.append((pts[0][0] + 3, pts[0][1] + 1))
    rng.shuffle(pts)
    print(len(pts))
    for x, y in pts:
        print(x, y)


pts = []
if kind == "small":
    pts = [(rng.randint(0, 7), rng.randint(0, 7)) for _ in range(n)]
elif kind == "line":
    dx, dy = rng.choice([(1, 0), (0, 1), (3, 4), (2, -5)])
    pts = [(k * dx, k * dy) for k in (rng.randint(-9, 9) for _ in range(n))]
elif kind == "rect":
    a, b = rng.randint(3, 12), rng.randint(3, 12)
    pts = [(0, 0), (3 * a, 4 * a), (3 * a - 4 * b, 4 * a + 3 * b), (-4 * b, 3 * b)]
    pts += [(rng.randint(-2, 3), rng.randint(3, 6)) for _ in range(n - 4)]
elif kind == "flat":
    pts = [(rng.randint(-50, 50), rng.randint(-3, 3)) for _ in range(n)]
elif kind == "slant":
    for _ in range(n):
        u, v = rng.randint(-40, 40), rng.randint(-4, 4)
        pts.append((u * 3 - v * 2, u * 2 + v * 3))
elif kind == "obtuse":
    pts = [(0, 0), (20, 0), (rng.randint(30, 60), rng.randint(3, 20)), (rng.randint(-40, -10), rng.randint(3, 20))]
    pts += [(rng.randint(0, 20), rng.randint(1, 5)) for _ in range(n - 4)]
elif kind in ("circle", "ellipse", "halfdisc"):
    for i in range(n):
        a = 6.283185307179586 * i / n
        if kind == "circle":
            pts.append((int((B - 1) * math.cos(a)), int((B - 1) * math.sin(a))))
        elif kind == "ellipse":
            u, v = 9000000 * math.cos(a), 2000000 * math.sin(a)
            pts.append((int(0.8 * u - 0.6 * v), int(0.6 * u + 0.8 * v)))
        else:
            pts.append((int((B - 1) * math.cos(a / 2)), int((B - 1) * math.sin(a / 2))))
elif kind == "random":
    pts = [(rng.randint(-B, B), rng.randint(-B, B)) for _ in range(n)]
elif kind == "square":
    pts = [(-B, -B), (B, -B), (B, B), (-B, B)]
    pts += [(rng.choice([-B, B]), rng.randint(-B, B)) for _ in range(n - 4)]
elif kind == "bigline":
    pts = [(-B + 997 * k, -B + 991 * k) for k in rng.sample(range(20001), n)]
emit(pts)
