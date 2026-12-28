import sys
import cmath


def reader():
    data = iter(sys.stdin.read().split())

    def table(rows, cols, kind=float):
        return [[kind(next(data)) for _ in range(cols)] for _ in range(rows)]

    return table


def loss_of(X, Y, N, T, D, H, K, w):
    W, U, b, V, c = w
    total, marked = 0.0, 0
    for i in range(N):
        h = [0.0] * H
        for t in range(T):
            x = X[i][t * D:t * D + D]
            h = [cmath.tanh(b[0][j] + sum(x[d] * W[d][j] for d in range(D)) + sum(h[g] * U[g][j] for g in range(H))) for j in range(H)]
            if Y[i][t] >= 0:
                z = [c[0][k] + sum(h[j] * V[j][k] for j in range(H)) for k in range(K)]
                top = max(z, key=lambda v: v.real)
                total += top + cmath.log(sum(cmath.exp(v - top) for v in z)) - z[Y[i][t]]
                marked += 1
    return total / marked


table = reader()
for _ in range(table(1, 1, int)[0][0]):
    N, T, D, H, K = table(1, 5, int)[0]
    X, Y = table(N, T * D), table(N, T, int)
    w = [table(D, H), table(H, H), table(1, H), table(H, K), table(1, K)]
    print("%.6f" % loss_of(X, Y, N, T, D, H, K, w).real)
    tiny = 1e-20
    for part in w:
        for row in part:
            slopes = []
            for j in range(len(row)):
                old = row[j]
                row[j] = old + tiny * 1j
                slopes.append(loss_of(X, Y, N, T, D, H, K, w).imag / tiny)
                row[j] = old
            print(" ".join("%.6f" % v for v in slopes))
