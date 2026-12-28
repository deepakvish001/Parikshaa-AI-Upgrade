import sys
import numpy as np


def centred_fit(X, y, X_new):
    C = X - X.mean(axis=0)
    w = np.linalg.solve(C.T @ C, C.T @ (y - y.mean()))
    b = y.mean() - X.mean(axis=0) @ w
    new = b + (X_new - X.mean(axis=0)) @ w
    return b, w, new


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        known = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        X_new = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        b, w, new = centred_fit(known[:, :d], known[:, d], X_new)
        print(" ".join("%.9f" % v for v in [b, *w]))
        print(" ".join("%.9f" % v for v in new))


main()
