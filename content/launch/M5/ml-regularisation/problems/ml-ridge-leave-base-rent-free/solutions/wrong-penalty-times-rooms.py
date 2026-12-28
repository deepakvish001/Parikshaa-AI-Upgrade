import sys
import numpy as np


def rent_line(X, y, lam):
    mx = X.mean(axis=0)
    my = y.mean()
    Z = X - mx
    w = np.linalg.solve(Z.T @ Z + len(X) * lam * np.eye(X.shape[1]), Z.T @ (y - my))
    b = my - mx @ w
    return b, w


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, lam = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        rows = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        b, w = rent_line(rows[:, :d].copy(), rows[:, d].copy(), lam)
        print(" ".join("%.9f" % v for v in [b, *w]))


main()
