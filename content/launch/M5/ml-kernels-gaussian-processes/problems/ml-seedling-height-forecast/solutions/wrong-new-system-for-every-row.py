import sys
import numpy as np


def forecast_heights(X, y, gamma, lams, Q):
    def table(A, B):
        gap = (A ** 2).sum(axis=1)[:, None] + (B ** 2).sum(axis=1)[None, :] - 2.0 * A @ B.T
        return np.exp(-gamma * np.maximum(gap, 0.0))

    mean = y.mean()
    n = len(X)
    K = table(X, X)
    errors, alphas = [], []
    for lam in lams:
        shifted = K + lam * np.eye(n)
        total = 0.0
        for i in range(n):
            rest = np.arange(n) != i
            forecast = mean
            if n > 1:
                forecast += K[i, rest] @ np.linalg.solve(shifted[rest][:, rest], y[rest] - mean)
            total += (y[i] - forecast) ** 2
        errors.append(total / n)
        alphas.append(np.linalg.solve(shifted, y - mean))
    errors = np.array(errors)
    good = np.flatnonzero(errors <= errors.min() * (1 + 1e-9) + 1e-9)
    best = good[-1]
    return lams[best], errors[best], mean + table(Q, X) @ alphas[best]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, q, g = (int(v) for v in data[at:at + 4])
        gamma = float(data[at + 4])
        at += 5
        lams = np.array(data[at:at + g], dtype=np.float64)
        at += g
        rows = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        Q = np.array(data[at:at + q * d], dtype=np.float64).reshape(q, d)
        at += q * d
        lam, error, heights = forecast_heights(rows[:, :d].copy(), rows[:, d].copy(), gamma, lams, Q)
        print("%.6f %.6f" % (lam, error))
        print(" ".join("%.6f" % v for v in np.asarray(heights).tolist()))


main()
