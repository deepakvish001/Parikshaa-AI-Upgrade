import sys
import numpy as np


def fill_silent(X, mean, cov):
    silent = np.isnan(X)
    filled, unsure = X.copy(), np.zeros(X.shape)
    sets, which = np.unique(silent, axis=0, return_inverse=True)
    which = which.reshape(-1)
    for g, m in enumerate(sets):
        o = ~m
        days = np.flatnonzero(which == g)
        if not m.any():
            continue
        K = np.linalg.solve(cov[np.ix_(o, o)], cov[np.ix_(o, m)])
        filled[np.ix_(days, m)] = mean[m] + (X[np.ix_(days, o)] - mean[o]) @ K
        unsure[np.ix_(days, m)] = np.diag(cov)[m] - (cov[np.ix_(o, m)] * K).sum(axis=0)
    return filled, unsure


def main():
    data = sys.stdin.read().replace("?", "nan").split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        mean = np.array(data[at:at + d], dtype=np.float64)
        at += d
        cov = np.array(data[at:at + d * d], dtype=np.float64).reshape(d, d)
        at += d * d
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        filled, unsure = fill_silent(X, mean, cov)
        for row in np.concatenate((filled, unsure), axis=1):
            print(" ".join("%.6f" % v for v in row))


main()
