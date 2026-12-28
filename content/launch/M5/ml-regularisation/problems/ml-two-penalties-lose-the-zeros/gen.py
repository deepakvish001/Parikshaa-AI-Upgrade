import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, steps, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        a, k, q = n, d, steps
    else:
        a, k, q = rng.randint(1, n), rng.randint(1, d), rng.randint(1, steps)
        if kind == "wide":
            k = d
            a = rng.randint(1, max(1, d - 1))
    reach = 1.5 if kind in ("full", "small") else 4
    X = [[rng.uniform(-reach, reach) for _ in range(k)] for _ in range(a)]
    if kind == "alike":
        for row in X:
            for j in range(1, k):
                row[j] = 0.8 * row[0] + 0.2 * row[j]
    if kind == "zero":
        for j in range(k):
            if rng.random() < 0.4:
                for row in X:
                    row[j] = 0.0
    X = [[round(v, 2) + 0.0 for v in row] for row in X]
    true = [rng.choice([0, 0, rng.uniform(-8, 8)]) for _ in range(k)]
    y = [max(-100.0, min(100.0, sum(p * v for p, v in zip(true, row)) + rng.gauss(0, 1))) for row in X]
    size = max(sum(v * v for row in X for v in row) / a, 1.0)
    step = max(0.000001, int(rng.uniform(0.1, 0.99) / size * 1e6) / 1e6)
    lam = {"heavy": rng.uniform(5, 200), "none": 0.0}.get(kind, rng.uniform(0.1, 4))
    mix = rng.choice([0, 1, rng.random(), rng.random()]) if kind != "full" else 0.7
    out.append("%d %d %.2f %.2f %.6f %d" % (a, k, lam, mix, step, q))
    out += [" ".join("%.2f" % v for v in row) for row in X]
    out.append(" ".join("%.2f" % v for v in y))
print("\n".join(out))
