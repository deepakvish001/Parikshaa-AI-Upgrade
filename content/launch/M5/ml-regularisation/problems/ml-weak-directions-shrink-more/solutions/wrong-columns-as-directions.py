import sys
import numpy as np


def shrink_report(X, y, lams):
    U, s, _ = np.linalg.svd(X, full_matrices=False)
    c = U.T @ y
    lam = lams[:, None]
    down = s * s + lam
    own = np.sort((X * X).sum(axis=0))[::-1][:len(s)]
    share = own / (own + lam)
    outside = max(0.0, float(y @ y - c @ c))
    error = ((lam / down * c) ** 2).sum(axis=1) + outside
    size = ((s * c / down) ** 2).sum(axis=1)
    return np.column_stack((share.min(axis=1), share.sum(axis=1), error, size))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        lams = np.array(data[at:at + m], dtype=np.float64)
        at += m
        for row in shrink_report(X, y, lams):
            print(" ".join("%.6f" % v for v in row))


main()
