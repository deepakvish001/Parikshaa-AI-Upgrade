import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, M, K, kind = A[0], A[1], A[2], A[3], A[4]
full = kind in ("wide", "deep")
out = [str(t)]
for _ in range(t):
    m = M if full else rng.randint(1, M)
    k = K if full else rng.randint(1, K)
    if kind == "deep":
        c, v = 0.0005, 0.0003
    elif kind == "tie":
        c, v = rng.choice([(0.25, 0.25), (0.5, 0), (0, 0), (0.125, 0.125), (1, 0)])
    elif kind == "dear":
        c, v = rng.uniform(0.3, 2), rng.uniform(0, 1)
    else:
        c, v = rng.uniform(0.01, 0.2), rng.uniform(0, 0.05)
    out.append("%d %d %.4f %.4f" % (m, k, c, v))
    out.append(" ".join(str(rng.randint(1, 1000 if rng.random() < 0.5 else 5)) for _ in range(m)))
    for _ in range(m):
        if kind == "deep":
            base = rng.uniform(0.995, 1)
            row = [min(1.0, base + rng.uniform(-0.003, 0.003)) for _ in range(k)]
        elif kind == "tie":
            row = [rng.choice([0, 0.5, 0.5, 1, 1, 0.25]) for _ in range(k)]
        else:
            base = rng.uniform(0.2, 0.99)
            row = [min(1.0, max(0.0, base + rng.uniform(-0.2, 0.2))) for _ in range(k)]
        out.append(" ".join("%.4f" % x for x in row))
print("\n".join(out))
