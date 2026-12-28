import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]


def sound(X):
    # is the table with the ones far from having a dependent column?
    k = len(X[0]) + 1
    R = [[1.0] + r for r in X]
    G = [[sum(r[i] * r[j] for r in R) / len(R) for j in range(k)] for i in range(k)]
    for c in range(k):
        p = max(range(c, k), key=lambda i: abs(G[i][c]))
        if abs(G[p][c]) < 0.02:
            return False
        G[c], G[p] = G[p], G[c]
        for i in range(c + 1, k):
            f = G[i][c] / G[c][c]
            G[i] = [a - f * b for a, b in zip(G[i], G[c])]
    return True


out = [str(t)]
for _ in range(t):
    k = d if kind in ("full", "wide") else rng.randint(1, d)
    extra = rng.randint(0, 1) if kind == "tight" else rng.randint(1, max(1, n))
    rows = n if kind == "full" else k + 1 + extra
    m = 1000 if kind == "full" else rng.randint(1, 5)
    while True:
        X = []
        for _ in range(rows):
            z = rng.uniform(-6, 6)
            if kind == "tied":
                X.append([round(z * 0.8 + rng.uniform(-4, 4), 2) for _ in range(k)])
            elif kind == "high":
                X.append([round(rng.uniform(4, 10), 2) for _ in range(k)])
            elif kind == "whole":
                X.append([float(rng.randint(-3, 3)) for _ in range(k)])
            else:
                X.append([round(rng.uniform(-10, 10), 2) for _ in range(k)])
        if kind == "full" or sound(X):
            break
    b, w = rng.uniform(-150, 150), [rng.uniform(-10, 10) for _ in range(k)]
    noise = 0.0 if kind == "exact" else 15.0
    out.append("%d %d %d" % (rows, k, m))
    for r in X:
        y = b + sum(a * c for a, c in zip(w, r)) + rng.uniform(-noise, noise)
        out.append(" ".join("%.2f" % v for v in r + [min(1000, max(-1000, y))]))
    for _ in range(m):
        out.append(" ".join("%.2f" % rng.uniform(-10, 10) for _ in range(k)))
print("\n".join(out))
