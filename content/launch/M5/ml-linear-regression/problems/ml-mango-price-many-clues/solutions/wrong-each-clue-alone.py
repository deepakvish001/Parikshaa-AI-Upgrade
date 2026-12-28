import sys
import numpy as np


def price_from_clues(X, y, X_new):
    A = np.column_stack((np.ones(len(X)), X))
    C = X - X.mean(axis=0)
    w = (C.T @ (y - y.mean())) / (C * C).sum(axis=0)
    theta = np.append(y.mean() - X.mean(axis=0) @ w, w)
    return theta, theta[0] + X_new @ theta[1:]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        sold = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        X_new = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        theta, new = price_from_clues(sold[:, :d], sold[:, d], X_new)
        print(" ".join("%.9f" % v for v in theta))
        print(" ".join("%.9f" % v for v in new))


main()
