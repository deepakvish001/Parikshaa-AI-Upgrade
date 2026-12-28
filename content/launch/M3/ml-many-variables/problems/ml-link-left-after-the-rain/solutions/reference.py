import sys
import numpy as np


def links_left(X, lam):
    n, d = X.shape
    flat = X.max(axis=0) == X.min(axis=0)
    gap = np.where(flat, 0.0, X - X.mean(axis=0))
    sd = np.where(flat, 1.0, np.sqrt((gap ** 2).mean(axis=0)))
    U = gap / sd
    P = np.linalg.inv(U.T @ U / n + lam * np.eye(d))
    root = np.sqrt(np.diag(P))
    links = -P / root[:, None] / root
    np.fill_diagonal(links, 1.0)
    return links


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, lam = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        for row in links_left(X, lam):
            print(" ".join("%.6f" % (round(v, 6) + 0.0) for v in row))


main()
