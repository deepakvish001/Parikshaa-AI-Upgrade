import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, sweeps, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        a, k, q = n, d, sweeps
    else:
        a, k, q = rng.randint(1, n), rng.randint(1, d), rng.randint(1, sweeps)
        if kind == "wide":
            k = d
            a = rng.randint(1, max(1, d - 1))
    base = [rng.uniform(-3, 3) for _ in range(a)]
    mix = rng.choice([0.3, 1.0]) if kind != "alike" else 2.0
    X = [[round(max(-10.0, min(10.0, mix * b + rng.uniform(-3, 3))), 2) + 0.0 for _ in range(k)] for b in base]
    if kind in ("zero", "full"):
        for j in range(k):
            if rng.random() < (0.4 if kind == "zero" else 0.05):
                for row in X:
                    row[j] = 0.0
    if kind == "twin":
        for j in range(1, k, 2):
            for row in X:
                row[j] = row[j - 1]
    true = [rng.choice([0, 0, rng.uniform(-6, 6)]) for _ in range(k)]
    y = [max(-100.0, min(100.0, sum(p * v for p, v in zip(true, row)) + rng.gauss(0, 2))) for row in X]
    lam = {"heavy": rng.uniform(20, 1000), "full": 0.4}.get(kind, rng.uniform(0.05, 4))
    start = [0.0] * k if kind == "cold" else [rng.uniform(-10, 10) for _ in range(k)]
    out.append("%d %d %.2f %d" % (a, k, lam, q))
    out += [" ".join("%.2f" % v for v in row) for row in X]
    out += [" ".join("%.2f" % v for v in y), " ".join("%.2f" % v for v in start)]
print("\n".join(out))
