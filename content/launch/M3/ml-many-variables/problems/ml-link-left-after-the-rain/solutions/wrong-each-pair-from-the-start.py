import sys
import numpy as np


def links_left(X, lam):
    n, d = X.shape
    flat = X.max(axis=0) == X.min(axis=0)
    gap = np.where(flat, 0.0, X - X.mean(axis=0))
    sd = np.where(flat, 1.0, np.sqrt((gap ** 2).mean(axis=0)))
    U = gap / sd
    K = U.T @ U / n + lam * np.eye(d)
    links = np.eye(d)
    for i in range(d):
        for j in range(i):
            p = [i, j]
            r = [k for k in range(d) if k != i and k != j]
            B = K[np.ix_(p, p)] - K[np.ix_(p, r)] @ np.linalg.solve(K[np.ix_(r, r)], K[np.ix_(r, p)])
            links[i, j] = links[j, i] = B[0, 1] / np.sqrt(B[0, 0] * B[1, 1])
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
