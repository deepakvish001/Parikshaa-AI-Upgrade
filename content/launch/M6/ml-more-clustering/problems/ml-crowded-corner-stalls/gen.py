import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "chain", "dense") else rng.randint(1, n)
    if kind == "full":
        spots = [(rng.randint(-9000, 9000), rng.randint(-9000, 9000)) for _ in range(60)]
        pts = []
        for _ in range(m):
            cx, cy = rng.choice(spots)
            pts.append((max(-10000, min(10000, int(rng.gauss(cx, 400)))), max(-10000, min(10000, int(rng.gauss(cy, 400))))))
        eps, need = 250, 8
    elif kind == "chain":
        # a long snake of stalls, each just in reach of the next, met in mixed order
        pts = [(5 * (i % 1000) - 2500, 5 * (i // 1000) * 200) for i in range(m)]
        rng.shuffle(pts)
        eps, need = 5, 3
    elif kind == "dense":
        pts = [(rng.randint(-50, 50), rng.randint(-50, 50)) for _ in range(m)]
        eps, need = 20000, m
    else:
        side = {"line": 2 * m, "grid": 4, "wide": 9}[kind]
        pts = [(rng.randint(0, side), 0 if kind == "line" else rng.randint(0, side)) for _ in range(m)]
        eps, need = rng.randint(1, 2 if kind != "wide" else 5), rng.randint(1, 5)
    out.append("%d %d %d %d" % (m, eps, need, rng.randrange(m)))
    out += ["%d %d" % p for p in pts]
print("\n".join(out))
