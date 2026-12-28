import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, L, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        a, k, q = n, d, L
    else:
        a, k, q = rng.randint(2, n), rng.randint(1, d), rng.randint(1, L)
        if kind == "wide":
            k = d
            a = rng.randint(2, max(2, d - 1))
        if kind == "tiny":
            a = rng.randint(2, 3)
    middle = [rng.uniform(-4, 4) for _ in range(k)]
    X = [[rng.gauss(m, 2) for m in middle] for _ in range(a)]
    if kind == "far":
        # one row far from all others pulls the model hard
        far = rng.randrange(a)
        X = [[m + (v - m) * (3 if i == far else 0.4) for v, m in zip(row, middle)] for i, row in enumerate(X)]
    if kind == "twin":
        for j in range(1, k, 2):
            for row in X:
                row[j] = row[j - 1]
    X = [[round(max(-10.0, min(10.0, v)), 2) + 0.0 for v in row] for row in X]
    true = [rng.uniform(-6, 6) for _ in range(k)]
    base = rng.uniform(-200, 200)
    y = [max(-500.0, min(500.0, base + sum(p * v for p, v in zip(true, row)) + rng.gauss(0, 6))) for row in X]
    lams = [10 ** rng.uniform(-0.95, 6 if kind == "tiny" else 3.5) for _ in range(q)]
    out.append("%d %d %d" % (a, k, q))
    out += [" ".join("%.2f" % v for v in row) for row in X]
    out += [" ".join("%.2f" % v for v in y), " ".join("%.2f" % v for v in lams)]
print("\n".join(out))
