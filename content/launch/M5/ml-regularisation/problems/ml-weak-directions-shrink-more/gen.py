import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, m, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        a, k, q = n, d, m
    else:
        a, k, q = rng.randint(1, n), rng.randint(1, d), rng.randint(1, m)
        if kind == "wide":
            k = d
            a = rng.randint(1, max(1, d - 1))
    X = [[rng.uniform(-9, 9) for _ in range(k)] for _ in range(a)]
    if kind in ("near", "full"):
        # readings that nearly repeat each other
        for j in range(1, k):
            if rng.random() < 0.5:
                g = rng.randrange(j)
                for row in X:
                    row[j] = row[g] + rng.uniform(-0.3, 0.3)
    if kind == "twin":
        for j in range(1, k, 2):
            for row in X:
                row[j] = row[j - 1]
    X = [[round(max(-10.0, min(10.0, v)), 2) for v in row] for row in X]
    if kind == "zero" and rng.random() < 0.5:
        j = rng.randrange(k)
        for row in X:
            row[j] = 0.0
    w = [rng.uniform(-1.5, 1.5) for _ in range(k)]
    y = [max(-50.0, min(50.0, sum(p * r for p, r in zip(w, row)) + rng.gauss(0, 6))) for row in X]
    if kind == "big":
        lams = [rng.uniform(1000, 1000000) for _ in range(q)]
    else:
        lams = [10 ** rng.uniform(0, 3.5) for _ in range(q)]
    out.append("%d %d %d" % (a, k, q))
    out += [" ".join("%.2f" % (v + 0.0) for v in row) for row in X]
    out += [" ".join("%.2f" % v for v in y), " ".join("%.2f" % v for v in lams)]
print("\n".join(out))
