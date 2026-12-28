import sys
import numpy as np


def fit_clouds(x, means, spread, rounds):
    n, k = len(x), len(means)
    weights = np.full(k, 1.0 / k)
    means = means.copy()
    covs = np.array([spread * np.eye(2) for _ in range(k)])
    history = []
    for turn in range(rounds + 1):
        logs = np.empty((n, k))
        for j in range(k):
            low = np.linalg.cholesky(covs[j])
            z = np.linalg.solve(low.T, (x - means[j]).T)
            logs[:, j] = np.log(weights[j]) - np.log(2 * np.pi)
            logs[:, j] -= 0.5 * np.log(np.diag(low)).sum()
            logs[:, j] -= 0.5 * (z ** 2).sum(axis=0)
        top = logs.max(axis=1, keepdims=True)
        part = np.exp(logs - top)
        total = part.sum(axis=1, keepdims=True)
        history.append((top + np.log(total)).sum())
        if turn == rounds:
            break
        shares = part / total
        size = shares.sum(axis=0)
        weights = size / n
        means = (shares.T @ x) / size[:, None]
        for j in range(k):
            gap = x - means[j]
            covs[j] = (shares[:, j, None] * gap).T @ gap / size[j]
    history = list(np.maximum.accumulate(history))
    return history, weights, means, covs


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, rounds, spread = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        flat = np.array(data[at:at + 2 * (n + k)], dtype=np.float64).reshape(n + k, 2)
        at += 2 * (n + k)
        history, weights, means, covs = fit_clouds(flat[:n], flat[n:], spread, rounds)
        print(" ".join("%.6f" % v for v in history))
        for w, m, c in zip(weights, means, covs):
            print(" ".join("%.6f" % v for v in (w, m[0], m[1], c[0, 0], c[0, 1], c[1, 1])))


main()
