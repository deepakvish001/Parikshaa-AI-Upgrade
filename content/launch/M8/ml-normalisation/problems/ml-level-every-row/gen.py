import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        B, T, D = [(3, 100, 100), (200, 1, 150), (1, 60, 500)][seed % 3]
    elif kind == "one":
        B, T, D = rng.randint(1, 3), rng.randint(1, 3), 1
    else:
        B, T, D = rng.randint(1, size), rng.randint(1, size), rng.randint(1, size + 2)
    eps = rng.choice(["0.000001", "0.00001", "0.001"]) if kind != "eps" else rng.choice(["0.1", "0.5", "1"])
    out.append("%d %d %d %s" % (B, T, D, eps))
    out.append(" ".join("%.2f" % rng.uniform(-3, 3) for _ in range(D)))
    out.append(" ".join("%.2f" % rng.uniform(-5, 5) for _ in range(D)))
    for _ in range(B * T):
        loud = rng.choice([0.01, 1, 30, 300]) if kind != "eps" else rng.choice([0.05, 0.5, 2])
        base = rng.uniform(-1, 1) * loud
        if kind == "flat" and rng.random() < 0.6:
            out.append(" ".join(["%.3f" % base] * D))
        else:
            out.append(" ".join("%.3f" % max(-1000, min(1000, base + rng.gauss(0, 1) * loud * 0.6)) for _ in range(D)))
print("\n".join(out))
