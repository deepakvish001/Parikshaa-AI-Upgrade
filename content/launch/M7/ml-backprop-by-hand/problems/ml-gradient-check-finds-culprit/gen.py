import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, d, h, k, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]


def some(rows, cols, top):
    return [[round(rng.uniform(-top, top), 2) for _ in range(cols)] for _ in range(rows)]


def show(rows, form="%.2f"):
    for row in rows:
        out.append(" ".join(form % v for v in row))


for _ in range(t):
    full = kind == "full"
    N = n if full else rng.randint(1, n)
    D = d if full else rng.randint(1, d)
    U = h if full else rng.randint(1, h)
    K = k if full else rng.randint(1, k)
    top = 0.4 if full else 1.2
    X, Y = some(N, D, 1.5), some(N, K, 2)
    if kind == "flat":
        dead = rng.randrange(D)
        for row in X:
            row[dead] = 0.0
    W1, b1, W2, b2 = some(D, U, top), some(1, U, top), some(U, K, top), some(1, K, top)
    g = [[[0.0] * U for _ in range(D)], [[0.0] * U], [[0.0] * K for _ in range(U)], [[0.0] * K]]
    for x, y in zip(X, Y):
        H = [math.tanh(b1[0][j] + sum(x[i] * W1[i][j] for i in range(D))) for j in range(U)]
        e = [2 * (b2[0][c] + sum(H[j] * W2[j][c] for j in range(U)) - y[c]) / N for c in range(K)]
        for c in range(K):
            g[3][0][c] += e[c]
            for j in range(U):
                g[2][j][c] += H[j] * e[c]
        for j in range(U):
            back = sum(W2[j][c] * e[c] for c in range(K)) * (1 - H[j] * H[j])
            g[1][0][j] += back
            for i in range(D):
                g[0][i][j] += x[i] * back
    spots = [(a, i, j) for a in range(4) for i in range(len(g[a])) for j in range(len(g[a][0]))]
    size = {s: abs(g[s[0]][s[1]][s[2]]) for s in spots}
    big = max(spots, key=lambda s: size[s])
    fine = [s for s in spots if size[s] >= 0.02] or [big]
    a, i, j = rng.choice(fine) if kind != "small" else min(fine, key=lambda s: size[s])
    if kind != "right" and rng.random() < 0.9:
        if kind == "flat":
            a, i, j = 0, dead, rng.randrange(U)
            g[a][i][j] = rng.choice([0.4, -0.05, 3.0])
        elif size[(a, i, j)] < 0.02:
            g[a][i][j] = 0.5
        else:
            g[a][i][j] *= rng.choice([-1, 2, 0.5, 0, N if N > 1 else 3])
    if big != (a, i, j) and size[big] >= 0.02:
        g[big[0]][big[1]][big[2]] *= 1.1
    out.append("%d %d %d %d %s %s" % (N, D, U, K, rng.choice(["0.002", "0.005"]), rng.choice(["0.2", "0.25", "0.3"])))
    for part in (X, Y, W1, b1, W2, b2):
        show(part)
    for part in g:
        show(part, "%.6f")
print("\n".join(out))
