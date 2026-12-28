import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "knots") else rng.randint(2, n)
    d = 5 if kind == "full" else 2 if kind == "knots" else rng.randint(1, 3)
    if kind == "knots":
        mids = [[rng.randint(-80, 80) for _ in range(d)] for _ in range(6)]
        weights = [40, 12, 5, 2, 1, 1]
        rows = []
        for _ in range(m):
            c = rng.choices(mids, weights)[0]
            rows.append([max(-100, min(100, round(rng.gauss(v, 9)))) for v in c])
    elif kind == "grid":
        rows = [[rng.randint(0, 3) for _ in range(d)] for _ in range(m)]
    elif kind == "heavy":
        c = [rng.randint(-20, 20) for _ in range(d)]
        rows = [[v + rng.randint(-2, 2) for v in c] if rng.random() < 0.7 else [rng.randint(-30, 30) for _ in range(d)] for _ in range(m)]
    else:
        rows = [[rng.randint(-100, 100) for _ in range(d)] for _ in range(m)]
    out.append("%d %d" % (m, d))
    out += [" ".join(map(str, r)) for r in rows]
print("\n".join(out))
