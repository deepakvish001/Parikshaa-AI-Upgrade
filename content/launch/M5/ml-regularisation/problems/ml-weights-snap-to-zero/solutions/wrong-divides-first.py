import sys
import numpy as np


def snap_weights(X, y, lam):
    r = X.T @ y
    length = (X * X).sum(axis=0)
    r = r / length
    return np.sign(r) * np.maximum(np.abs(r) - lam, 0.0)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, lam = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        w = snap_weights(X, y, lam)
        print(int(np.sum(w == 0)), " ".join("%.6f" % (v + 0.0) for v in w))


main()
