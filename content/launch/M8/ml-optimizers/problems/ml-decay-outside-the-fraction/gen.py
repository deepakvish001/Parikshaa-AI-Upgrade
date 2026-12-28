import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, d, R, rep, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    n, r, p = (d, R, rep) if full else (rng.randint(1, d), rng.randint(1, R), rng.randint(1, rep))
    lr, lam = rng.choice([0.05, 0.1, 0.5, 1]), rng.choice([0.01, 0.1, 0.3, 1])
    b1, b2 = rng.choice([0, 0.5, 0.9, 0.99]), rng.choice([0.5, 0.9, 0.99, 0.999, 0.9999])
    eps = rng.choice(["0.0001", "0.001", "0.1", "1"])
    if full:
        lr, lam, b1, b2, eps = 0.01, 0.1, 0.9, 0.999, "0.001"
    if kind == "off":
        lam = 0
    size = {"loud": 1000, "tiny": 0.05}.get(kind, 3)
    sizes = [size * (10 ** rng.uniform(-2, 1) if kind in ("spread", "full") else 1) for _ in range(n)]
    rows = [[round(rng.uniform(-s, s), 3) for s in sizes] for _ in range(r)]
    if kind == "rare":
        rows = [[x if rng.random() < 0.3 else 0 for x in row] for row in rows]
    big = 100 if kind == "heavy" else 5
    w = [round(rng.uniform(-big, big), 3) for _ in range(n)]
    out += ["%d %d %d" % (n, r, p), "%s %s %s %s %s" % (lr, b1, b2, eps, lam), " ".join("%.3f" % x for x in w)]
    out += [" ".join("%.3f" % x for x in row) for row in rows]
print("\n".join(out))
