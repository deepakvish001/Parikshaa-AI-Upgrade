import sys
import math


def reader():
    data = iter(sys.stdin.read().split())

    def table(rows, cols, kind=float):
        return [[kind(next(data)) for _ in range(cols)] for _ in range(rows)]

    return table


def step(x, h, cell):
    W, U, b = cell
    return [math.tanh(b[j] + sum(x[d] * W[d][j] for d in range(len(x))) + sum(h[g] * U[g][j] for g in range(len(h)))) for j in range(len(h))]


table = reader()
for _ in range(table(1, 1, int)[0][0]):
    N, T, D, F, B, K = table(1, 6, int)[0]
    lengths = table(1, N, int)[0]
    X = table(N, T * D)
    ahead = (table(D, F), table(F, F), table(1, F)[0])
    back = (table(D, B), table(B, B), table(1, B)[0])
    V = table(F + B, K)
    for i in range(N):
        words = [X[i][t * D:t * D + D] for t in range(lengths[i])]
        left, h = [], [0.0] * F
        for x in words:
            h = step(x, h, ahead)
            left.append(h)
        right, h = {}, [0.0] * B
        for t in range(lengths[i] - 1, -1, -1):
            h = step(words[t], h, back)
            right[t] = h
        out = [0.0] * (T * K)
        for t in range(lengths[i]):
            both = left[t] + right[t]
            for k in range(K):
                out[t * K + k] = sum(both[j] * V[j][k] for j in range(F + B))
        print(" ".join("%.6f" % v for v in out))
