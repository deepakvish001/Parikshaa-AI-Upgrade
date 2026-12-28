import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("street", "blobs", "wide", "rows") else rng.randint(1, n)
    if kind == "grid":
        side = rng.randint(3, 7)
        pts = [(rng.randint(0, side), rng.randint(0, side)) for _ in range(m)]
        reach, crowd = rng.randint(1, 2), rng.randint(2, 5)
    elif kind == "line":
        pts = [(rng.randint(0, 2 * n), 0) for _ in range(m)]
        reach, crowd = rng.randint(1, 4), rng.randint(3, 5)
    elif kind == "far":
        pts = [(rng.choice([-1, 1]) * 1000000 + rng.randint(-3, 3) * 0, rng.randint(-10, 10) * 100000) for _ in range(m)]
        reach, crowd = rng.choice([100000, 200000, 1000000]), rng.randint(2, 4)
    elif kind == "street":
        pts = [(i * 100, round(3000 * math.sin(i / 60))) for i in range(m)]
        reach, crowd = 220, 3
    elif kind == "rows":
        pts = []
        for i in range(m):
            row = i % 8
            pts.append((i // 8 * 50, row * 160))
        reach, crowd = 100, 5
    elif kind == "blobs":
        mids = [(rng.randint(-9000, 9000), rng.randint(-9000, 9000), rng.randint(100, 900)) for _ in range(12)]
        pts = []
        for _ in range(m):
            a, b, s = rng.choice(mids)
            pts.append((round(rng.gauss(a, s)), round(rng.gauss(b, s))) if rng.random() < 0.85 else (rng.randint(-10000, 10000), rng.randint(-10000, 10000)))
        reach, crowd = 160, 9
    else:
        pts = [(rng.randint(-1000000, 1000000), rng.randint(-1000000, 1000000)) for _ in range(m)]
        reach, crowd = 24000, 5
    rng.shuffle(pts)
    out.append("%d %d %d" % (m, reach, crowd))
    out += ["%d %d" % p for p in pts]
print("\n".join(out))
