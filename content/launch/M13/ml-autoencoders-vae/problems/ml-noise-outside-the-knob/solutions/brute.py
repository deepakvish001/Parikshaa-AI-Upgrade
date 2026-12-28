import sys
import math


def draw_and_send_back(mu, logvar, eps, A, X):
    S, n, k, d = len(eps), len(mu), len(A), len(A[0])
    z = [[[0.0] * k for _ in range(n)] for _ in range(S)]
    by_mean = [[0.0] * k for _ in range(n)]
    by_log = [[0.0] * k for _ in range(n)]
    for s in range(S):
        for i in range(n):
            moved = [math.sqrt(math.exp(logvar[i][j])) * eps[s][i][j] for j in range(k)]
            code = [mu[i][j] + moved[j] for j in range(k)]
            z[s][i] = code
            off = [sum(code[j] * A[j][p] for j in range(k)) - X[i][p] for p in range(d)]
            for j in range(k):
                slope = sum(off[p] * A[j][p] for p in range(d))
                by_mean[i][j] += slope / S
                by_log[i][j] += slope * moved[j] / 2 / S
    return z, by_mean, by_log


def main():
    data = iter(sys.stdin.read().split())

    def table(rows, cols):
        return [[float(next(data)) for _ in range(cols)] for _ in range(rows)]

    for _ in range(int(next(data))):
        S, n, k, d = (int(next(data)) for _ in range(4))
        mu, logvar = table(n, k), table(n, k)
        eps = [table(n, k) for _ in range(S)]
        A, X = table(k, d), table(n, d)
        z, by_mean, by_log = draw_and_send_back(mu, logvar, eps, A, X)
        for part in z + [by_mean, by_log]:
            for row in part:
                print(" ".join("%.6f" % v for v in row))


main()
