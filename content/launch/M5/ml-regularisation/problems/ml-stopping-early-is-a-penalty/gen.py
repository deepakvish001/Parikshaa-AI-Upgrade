import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, steps, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind in ("full", "tall"):
        a, k = n, d
    else:
        a, k = rng.randint(1, n), rng.randint(1, d)
        if kind == "wide":
            k = d
            a = rng.randint(1, max(1, d - 1))
    # each clue has its own size, so the directions have very different strengths
    reach = [10 ** rng.uniform(-0.3, 0.6) for _ in range(k)]
    X = [[rng.gauss(0, r) for r in reach] for _ in range(a)]
    if kind in ("near", "full"):
        for j in range(1, k):
            if rng.random() < 0.5:
                g = rng.randrange(j)
                for row in X:
                    row[j] = row[g] + rng.uniform(-0.3, 0.3)
    if kind == "twin":
        for j in range(1, k, 2):
            for row in X:
                row[j] = row[j - 1]
    X = [[round(max(-10.0, min(10.0, v)), 2) + 0.0 for v in row] for row in X]
    true = [rng.uniform(-4, 4) for _ in range(k)]
    y = [max(-100.0, min(100.0, sum(p * v for p, v in zip(true, row)) + rng.gauss(0, 3))) for row in X]
    size = max(sum(v * v for row in X for v in row) / a, 1.0)
    step = max(0.000001, int(rng.uniform(0.3, 0.99) / size * 1e6) / 1e6)
    q = rng.randint(1, steps) if steps <= 1000 else min(steps, int(10 ** rng.uniform(1, 9)))
    if kind == "full":
        q = steps
    out.append("%d %d %.6f %d" % (a, k, step, q))
    out += [" ".join("%.2f" % v for v in row) for row in X]
    out.append(" ".join("%.2f" % v for v in y))
print("\n".join(out))
