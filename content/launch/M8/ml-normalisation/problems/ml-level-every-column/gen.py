import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        N, D = [(5000, 8), (80, 500)][seed % 2]
    elif kind == "single":
        N, D = 1, rng.randint(1, size)
    else:
        N, D = rng.randint(1, size), rng.randint(1, size)
    eps = rng.choice(["0.1", "0.5", "1"]) if kind == "eps" else rng.choice(["0.000001", "0.00001", "0.001"])
    out.append("%d %d %s" % (N, D, eps))
    out.append(" ".join("%.2f" % rng.uniform(-4, 4) for _ in range(D)))
    out.append(" ".join("%.2f" % rng.uniform(-5, 5) for _ in range(D)))
    columns = []
    for _ in range(D):
        wide = rng.choice([1, 2, 40, 300])
        base = rng.randint(-600, 600)
        if kind == "eps":
            wide = 1
        if kind == "flat" and rng.random() < 0.6:
            wide = 0
        columns.append([max(-1000, min(1000, base + rng.randint(-wide, wide))) for _ in range(N)])
    for i in range(N):
        out.append(" ".join(str(c[i]) for c in columns))
print("\n".join(out))
