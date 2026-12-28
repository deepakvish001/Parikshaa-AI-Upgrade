import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, d, R, rep, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    a, r, p = (d, R, rep) if full else (rng.randint(1, d), rng.randint(1, R), rng.randint(1, rep))
    lr = rng.choice([0.01, 0.1, 0.5, 1])
    b1, b2 = rng.choice([0, 0.5, 0.8, 0.9, 0.99]), rng.choice([0, 0.5, 0.9, 0.99, 0.999, 0.9999])
    eps = rng.choice(["1e-8", "0.001", "0.1", "1"])
    if kind == "eps":
        eps = rng.choice(["0.3", "1"])
    if kind == "slow":
        b1, b2, lr = 0.99, 0.9, 1
    size = {"loud": 1000, "tiny": 0.05}.get(kind, 3)
    rows = [[round(rng.uniform(-size, size), 3) for _ in range(a)] for _ in range(r)]
    if kind == "rare":
        rows = [[x if rng.random() < 0.3 else 0 for x in row] for row in rows]
    w = [round(rng.uniform(-5, 5), 3) for _ in range(a)]
    out += ["%d %d %d %d" % (a, r, p, rng.randint(1, min(20, r * p))), "%s %s %s %s" % (lr, b1, b2, eps), " ".join("%.3f" % x for x in w)]
    out += [" ".join("%.3f" % x for x in row) for row in rows]
print("\n".join(out))
