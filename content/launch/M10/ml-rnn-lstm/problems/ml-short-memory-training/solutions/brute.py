import sys
import cmath
import math


def reader():
    data = iter(sys.stdin.read().split())

    def table(rows, cols, kind=float):
        return [[kind(next(data)) for _ in range(cols)] for _ in range(rows)]

    return table


def step(x, h, W, U, b):
    return [cmath.tanh(b[j] + sum(x[d] * W[d][j] for d in range(len(x))) + sum(h[g] * U[g][j] for g in range(len(h)))) for j in range(len(h))]


def gradient(X, Y, W, U, b, v, chunk, T, D, H):
    grad = [[0.0] * H for _ in range(H)]
    for xs, ys in zip(X, Y):
        words = [xs[t * D:t * D + D] for t in range(T)]
        start = [0.0] * H
        for low in range(0, T, chunk):
            part = range(low, min(T, low + chunk))
            for g in range(H):
                for j in range(H):
                    old = U[g][j]
                    U[g][j] = old + 1e-20j
                    h, loss = start, 0.0
                    for t in part:
                        h = step(words[t], h, W, U, b)
                        loss += 0.5 * (sum(p * q for p, q in zip(h, v)) - ys[t]) ** 2
                    U[g][j] = old
                    grad[g][j] += complex(loss).imag / 1e-20
            for t in part:
                start = [z.real for z in step(words[t], start, W, U, b)]
    return grad


table = reader()
for _ in range(table(1, 1, int)[0][0]):
    N, T, D, H, k = table(1, 5, int)[0]
    X, Y = table(N, T * D), table(N, T)
    W, U, b, v = table(D, H), table(H, H), table(1, H)[0], table(1, H)[0]
    cut = gradient(X, Y, W, U, b, v, k, T, D, H)
    full = gradient(X, Y, W, U, b, v, T, T, D, H)
    size = math.sqrt(sum(q * q for row in full for q in row))
    off = math.sqrt(sum((p - q) ** 2 for r, s in zip(cut, full) for p, q in zip(r, s)))
    print("%.6f" % (off / size if size > 0 else 0.0))
    for row in cut:
        print(" ".join("%.6f" % p for p in row))
