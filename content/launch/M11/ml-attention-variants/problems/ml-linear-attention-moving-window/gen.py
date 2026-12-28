import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, w, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    N = n if kind in ("made", "madesmall") else rng.randint(1, n)
    W = w if kind == "made" else rng.randint(1, w)
    d, e = rng.randint(1, 2), rng.randint(1, 2)
    if kind in ("made", "madesmall"):
        if kind == "made":
            d, e = 2, 2
        out.append("%d %d %d %d %d %d" % (N, W, d, e, rng.randint(1, 1000000), max(1, N // (5000 if t == 1 else 100))))
        continue
    out.append("%d %d %d %d 0 1" % (N, W, d, e))
    for which in "FG":
        for i in range(N):
            row = []
            for _ in range(d):
                if kind == "fall" and which == "G":
                    p = 8 - 18 * i // N
                elif kind == "spike" and which == "G":
                    p = 8 if rng.random() < 0.15 else rng.randint(-9, -7)
                elif kind == "even":
                    p = 0
                else:
                    p = rng.randint(-9, 8)
                row.append("%de%d" % (rng.randint(1, 9), p))
            out.append(" ".join(row))
    for _ in range(N):
        out.append(" ".join("%g" % round(rng.uniform(-100, 100), 1) for _ in range(e)))
print("\n".join(out))
