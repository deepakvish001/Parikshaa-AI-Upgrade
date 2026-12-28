import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]


def clear(X, g, k):
    """True when the k largest spreads are apart and the first leaf is off the middle (plain Jacobi turns)."""
    n = len(X)
    K = [[math.exp(-g * sum((p - q) ** 2 for p, q in zip(a, b))) for b in X] for a in X]
    c = [sum(r) / n for r in K]
    w = sum(c) / n
    K = [[K[i][j] - c[i] - c[j] + w for j in range(n)] for i in range(n)]
    V = [[float(i == j) for j in range(n)] for i in range(n)]
    for _ in range(12):
        for p in range(n):
            for q in range(p + 1, n):
                h = 0.5 * math.atan2(2 * K[p][q], K[q][q] - K[p][p])
                co, si = math.cos(h), math.sin(h)
                for r in K + V:
                    r[p], r[q] = co * r[p] - si * r[q], si * r[p] + co * r[q]
                a, b = K[p], K[q]
                K[p], K[q] = [co * x - si * y for x, y in zip(a, b)], [si * x + co * y for x, y in zip(a, b)]
    top = sorted(((K[i][i], V[0][i]) for i in range(n)), reverse=True)
    return all(top[i][0] - top[i + 1][0] > 0.003 and abs(top[i][1]) * math.sqrt(top[i][0]) > 0.003 for i in range(k))


def leaf(d, spots, shift):
    c = rng.choice(spots) if kind == "groups" else [0.0] * d
    return [round(max(-10, min(10, c[j] * 1.5 + rng.gauss(0, 1.0) * (1 + j) + shift)), 4) for j in range(d)]


out = [str(t)]
for _ in range(t):
    full = kind in ("full", "far") or n > 12
    while True:
        a = n if full else rng.randint(2, n)
        d = 4 if full else rng.randint(1, 4)
        k = 3 if full else min(a - 1, rng.randint(1, 3))
        g = rng.choice([0.05, 0.1, 0.2]) if full else rng.choice([0.05, 0.3, 1.0, 2.5])
        spots = [[rng.uniform(-2, 2) for _ in range(d)] for _ in range(3)]
        X = [leaf(d, spots, 0) for _ in range(a)]
        if full or clear(X, g, k):
            break
    b = m if full else rng.randint(1, m)
    X += [leaf(d, spots, 3 if kind in ("shift", "far") else 0) for _ in range(b)]
    out.append("%d %d %d %d %g" % (a, b, d, k, g))
    out += [" ".join("%.4f" % x for x in r) for r in X]
print("\n".join(out))
