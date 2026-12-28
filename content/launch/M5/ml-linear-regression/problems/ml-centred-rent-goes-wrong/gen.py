import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]


def sound(X):
    # after centring, is every clue far from constant and from a mix of the others?
    k, r = len(X[0]), len(X)
    mid = [sum(row[j] for row in X) / r for j in range(k)]
    G = [[sum((row[i] - mid[i]) * (row[j] - mid[j]) for row in X) / r for j in range(k)] for i in range(k)]
    for c in range(k):
        p = max(range(c, k), key=lambda i: abs(G[i][c]))
        if abs(G[p][c]) < 1:
            return False
        G[c], G[p] = G[p], G[c]
        for i in range(c + 1, k):
            f = G[i][c] / G[c][c]
            G[i] = [a - f * b for a, b in zip(G[i], G[c])]
    return True


out = [str(t)]
for _ in range(t):
    k = d if kind in ("full", "wide") else rng.randint(1, d)
    rows = n if kind == "full" else k + 1 + rng.randint(1, max(1, n))
    m = 1000 if kind == "full" else 1 if kind == "alone" else rng.randint(1, 5)
    while True:
        X = []
        for _ in range(rows):
            z = rng.uniform(0, 60)
            if kind == "tied":
                X.append([round(z + rng.uniform(0, 40), 1) for _ in range(k)])
            elif kind == "high":
                X.append([round(rng.uniform(80, 100), 1) for _ in range(k)])
            elif kind == "whole":
                X.append([float(rng.randint(0, 8)) for _ in range(k)])
            else:
                X.append([round(rng.uniform(0, 100), 1) for _ in range(k)])
        if kind == "full" or sound(X):
            break
    b, w = rng.uniform(-200, 200), [rng.uniform(-1.3, 1.3) for _ in range(k)]
    out.append("%d %d %d" % (rows, k, m))
    for r in X:
        y = b + sum(a * c for a, c in zip(w, r)) + rng.uniform(-10, 10)
        out.append(" ".join("%.1f" % v for v in r + [min(1000, max(-1000, y))]))
    for _ in range(m):
        out.append(" ".join("%.1f" % rng.uniform(0, 100) for _ in range(k)))
print("\n".join(out))
