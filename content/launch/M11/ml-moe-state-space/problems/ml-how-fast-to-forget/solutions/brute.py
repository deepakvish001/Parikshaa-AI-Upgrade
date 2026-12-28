import sys
import math


def softplus(z):
    if z > 0:
        return z + math.log1p(math.exp(-z))
    return math.log1p(math.exp(z))


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        part = [[float(v) for v in data[at + r * cols:at + r * cols + cols]] for r in range(rows)]
        at += rows * cols
        return part

    for _ in range(int(data[0])):
        n, d, N = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        X, G, g = table(n, d), table(d, d), table(1, d)[0]
        U, R, P, D = table(N, d), table(N, d), table(d, N), table(1, d)[0]
        H = [[0.0] * N for _ in range(d)]
        for x in X:
            B = [sum(U[j][i] * x[i] for i in range(d)) for j in range(N)]
            C = [sum(R[j][i] * x[i] for i in range(d)) for j in range(N)]
            y = []
            for i in range(d):
                step = softplus(g[i] + sum(G[i][c] * x[c] for c in range(d)))
                total = D[i] * x[i]
                for j in range(N):
                    H[i][j] = math.exp(-step * P[i][j]) * H[i][j] + step * B[j] * x[i]
                    total += C[j] * H[i][j]
                y.append(total)
            print(" ".join("%.6f" % v for v in y))
        for row in H:
            print(" ".join("%.6f" % v for v in row))


main()
