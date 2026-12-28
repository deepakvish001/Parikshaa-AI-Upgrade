import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, d, m, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]


def q(top, zero=0.0):
    return 0 if rng.random() < zero else rng.randint(-4 * top, 4 * top) / 4


def show(rows):
    for row in rows:
        out.append(" ".join("%g" % v for v in row))


for _ in range(t):
    if kind == "full":
        X = [rng.choices((0, 1, -1, 2), k=d) for _ in range(n)]
        for i in range(0, d, 7):
            for row in X:
                row[i] = 0
        W = [rng.choices((0, 1, -1, 2, -3), k=m) for _ in range(d)]
        b = [rng.choice([0, 20, -60, -90, -400]) for _ in range(m)]
        G = [rng.choices((0, 1, -1, 3), k=m) for _ in range(n)]
        out.append("%d %d %d" % (n, d, m))
        for part in (X, W, [b], G):
            show(part)
        continue
    N, D, M = rng.randint(1, n), rng.randint(1, d), rng.randint(1, m)
    if kind == "cancel":
        N = max(2, N)
    X = [[q(2, 0.5 if kind == "sparse" else 0.1) for _ in range(D)] for _ in range(N)]
    G = [[q(2, 0.5 if kind == "sparse" else 0.1) for _ in range(M)] for _ in range(N)]
    if kind == "cancel":
        for r in range(1, N, 2):
            X[r] = list(X[r - 1])
            G[r] = [-v for v in G[r - 1]]
        if N % 2:
            G[-1] = [0] * M
    W = [[q(2) for _ in range(M)] for _ in range(D)]
    b = []
    for j in range(M):
        peak = max(sum(X[r][i] * W[i][j] for i in range(D)) for r in range(N))
        turn = rng.random()
        if kind == "awake" or turn < 0.35:
            low = min(sum(X[r][i] * W[i][j] for i in range(D)) for r in range(N))
            b.append(rng.choice([0.25, 1, 3]) - math.floor(4 * low) / 4)
        elif turn < 0.65:
            # the best row lands on 0 or as near above or below it as a quarter allows
            b.append(-math.ceil(4 * peak) / 4)
        else:
            b.append(q(3) - (4 if kind == "low" else 0))
    out.append("%d %d %d" % (N, D, M))
    for part in (X, W, [b], G):
        show(part)
print("\n".join(out))
