import sys
import numpy as np


def centre_and_spread(X):
    """Mean and standard deviation of each column; the spread is inf for a column with one single value."""
    spread = X.std(axis=0)
    spread[X.max(axis=0) == X.min(axis=0)] = np.inf
    return X.mean(axis=0), spread


def pick(Z, y, keep):
    """The keep columns of the scaled Z with the largest |correlation| with y."""
    r = np.abs(Z.T @ (y - y.mean())) / (len(y) * max(y.std(), 1e-300))
    return np.argsort(-np.round(r, 11), kind="stable")[:keep]


def ridge(Z, y, lam):
    return np.linalg.solve(Z.T @ Z + lam * np.eye(Z.shape[1]), Z.T @ (y - y.mean()))


def cv_error(X, y, fold, k, keep, lam):
    guess = np.zeros(len(y))
    for g in range(k):
        known = fold != g
        mean, spread = centre_and_spread(X[known])
        Z = (X - mean) / spread
        Z = Z[:, pick(Z[known], y[known], keep)]
        w = ridge(Z[known], y[known], lam)
        chosen = pick(((X - mean) / spread)[known], y[known], keep)
        own_mean, own_spread = centre_and_spread(X[~known])
        Z = ((X - own_mean) / own_spread)[:, chosen]
        guess[~known] = Z[~known] @ w + y[known].mean()
    return np.mean((guess - y) ** 2)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, k, keep = (int(z) for z in data[at:at + 4])
        lam = float(data[at + 4])
        at += 5
        fold = np.array(data[at:at + n], dtype=np.int64)
        at += n
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        print("%.8f" % cv_error(table[:, :d], table[:, d], fold, k, keep, lam))


main()
