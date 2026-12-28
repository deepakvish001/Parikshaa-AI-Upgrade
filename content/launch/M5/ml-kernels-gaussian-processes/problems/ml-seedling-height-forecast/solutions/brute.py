import sys
import math


def like(a, b, gamma):
    return math.exp(-gamma * sum((p - q) ** 2 for p, q in zip(a, b)))


def solve(M, v):
    n = len(M)
    M = [row[:] + [v[i]] for i, row in enumerate(M)]
    for i in range(n):
        p = max(range(i, n), key=lambda r: abs(M[r][i]))
        M[i], M[p] = M[p], M[i]
        for r in range(i + 1, n):
            f = M[r][i] / M[i][i]
            for c in range(i, n + 1):
                M[r][c] -= f * M[i][c]
    out = [0.0] * n
    for i in range(n - 1, -1, -1):
        out[i] = (M[i][n] - sum(M[i][c] * out[c] for c in range(i + 1, n))) / M[i][i]
    return out


def forecast(X, y, mean, gamma, lam, x):
    if not X:
        return mean
    n = len(X)
    M = [[like(X[i], X[j], gamma) + (lam if i == j else 0.0) for j in range(n)] for i in range(n)]
    alpha = solve(M, [v - mean for v in y])
    return mean + sum(a * like(x, row, gamma) for a, row in zip(alpha, X))


def forecast_heights(X, y, gamma, lams, Q):
    n = len(X)
    mean = sum(y) / n
    errors = []
    for lam in lams:
        total = 0.0
        for i in range(n):
            total += (y[i] - forecast(X[:i] + X[i + 1:], y[:i] + y[i + 1:], mean, gamma, lam, X[i])) ** 2
        errors.append(total / n)
    limit = min(errors) * (1 + 1e-9) + 1e-9
    at = max(i for i in range(len(lams)) if errors[i] <= limit)
    return lams[at], errors[at], [forecast(X, y, mean, gamma, lams[at], x) for x in Q]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, q, g = (int(v) for v in data[at:at + 4])
        gamma = float(data[at + 4])
        at += 5
        lams = [float(v) for v in data[at:at + g]]
        at += g
        X, y, Q = [], [], []
        for _ in range(n):
            X.append([float(v) for v in data[at:at + d]])
            y.append(float(data[at + d]))
            at += d + 1
        for _ in range(q):
            Q.append([float(v) for v in data[at:at + d]])
            at += d
        lam, error, heights = forecast_heights(X, y, gamma, lams, Q)
        print("%.6f %.6f" % (lam, error))
        print(" ".join("%.6f" % v for v in heights))


main()
