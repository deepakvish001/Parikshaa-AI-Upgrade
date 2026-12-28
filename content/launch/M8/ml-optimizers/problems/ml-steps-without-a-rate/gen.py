import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, d, R, rep, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    n, r, p = (d, R, rep) if full else (rng.randint(1, d), rng.randint(1, R), rng.randint(1, rep))
    rho = rng.choice([0, 0.5, 0.9, 0.95, 0.99, 0.999])
    a, b = rng.choice(["1e-6", "0.0001", "0.01", "1"]), rng.choice(["1e-6", "0.001", "0.1", "1"])
    if full:
        rho, a, b = 0.95, "0.0001", "1e-6"
    if kind == "short":
        rho = rng.choice([0, 0.5])
    size = {"loud": 1000, "tiny": 0.05}.get(kind, 3)
    rows = [[round(rng.uniform(-size, size), 3) for _ in range(n)] for _ in range(r)]
    if kind == "rare":
        rows = [[x if rng.random() < 0.3 else 0 for x in row] for row in rows]
    if kind == "push":
        rows = [[abs(x) for x in row] for row in rows]
    w = [round(rng.uniform(-5, 5), 3) for _ in range(n)]
    out += ["%d %d %d" % (n, r, p), "%s %s %s" % (rho, a, b), " ".join("%.3f" % x for x in w)]
    out += [" ".join("%.3f" % x for x in row) for row in rows]
print("\n".join(out))
