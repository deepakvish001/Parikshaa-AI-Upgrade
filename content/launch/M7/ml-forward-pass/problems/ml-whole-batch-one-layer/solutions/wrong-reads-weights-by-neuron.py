import sys
import numpy as np


def dense_relu(X, W, b):
    Z = X @ W.reshape(W.shape[1], W.shape[0]).T + b
    return np.maximum(0.0, Z)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, p, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        size = max(n, 1) * p
        X = np.array(data[at:at + size], dtype=np.float64)
        if n > 0:
            X = X.reshape(n, p)
        at += size
        W = np.array(data[at:at + p * q], dtype=np.float64).reshape(p, q)
        at += p * q
        b = np.array(data[at:at + q], dtype=np.float64)
        at += q
        A = np.asarray(dense_relu(X, W, b))
        print(*A.shape)
        for row in np.atleast_2d(A):
            print(" ".join("%.6f" % v for v in row))


main()
