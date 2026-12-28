import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, d, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    how = rng.choice(["hills", "bowl", "flat", "peak"]) if kind == "mix" else kind
    n = d if kind in ("full", "deep") else rng.randint(1, d)
    lo = {"hills": -6, "bowl": 2, "flat": 0, "peak": -9, "full": -6, "deep": -9}[how]
    wide = 6 / n ** 0.5
    M = [[0.0] * n for _ in range(n)]
    for i in range(n):
        for j in range(i):
            M[i][j] = M[j][i] = round(rng.uniform(-wide, wide), 1)
        M[i][i] = round(rng.uniform(lo, lo + 8), 1)
    b = [round(rng.uniform(-5, 5), 1) for _ in range(n)]
    c = [round(rng.uniform(0.1, 3), 1) for _ in range(n)]
    far = rng.choice([1, 3, 15]) if how != "peak" else 0.5
    x = [round(rng.uniform(-far, far), 2) for _ in range(n)]
    floor = rng.choice(["0.05", "0.35", "1.05", "4.05"]) if kind != "deep" else "0.03"
    share = rng.choice(["0.0001", "0.1", "0.3", "0.4"])
    tol = rng.choice(["0.001", "0.01", "0.5"]) if kind not in ("full", "deep") else "0.001"
    most = rng.choice([1, 2, 5, 30, 60]) if kind not in ("full", "deep") else 60
    out.append("%d %d %s %s %s" % (n, most, floor, share, tol))
    out += [" ".join("%g" % v for v in r) for r in M + [b, c, x]]
print("\n".join(out))
