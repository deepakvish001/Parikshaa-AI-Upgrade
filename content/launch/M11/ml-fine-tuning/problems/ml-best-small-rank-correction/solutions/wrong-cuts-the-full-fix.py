import sys
import numpy as np


def least_losses(X, Y, W0, ranks):
    miss = Y - X @ W0
    U, size, _ = np.linalg.svd(X, full_matrices=False)
    real = size > size[0] * max(X.shape) * np.finfo(float).eps * 8
    inside = U[:, real].T @ miss
    lost = np.sum((miss - U[:, real] @ inside) ** 2)
    left = np.zeros(101)
    if real.any():
        squares = np.linalg.svd(inside, compute_uv=False) ** 2
        tails = np.cumsum(squares[::-1])[::-1]
        left[:len(tails)] = tails
    full = np.linalg.lstsq(X, miss, rcond=None)[0]
    a, s, b = np.linalg.svd(full, full_matrices=False)
    return np.array([np.mean((X @ (a[:, :r] * s[:r]) @ b[:r] - miss) ** 2) for r in ranks])


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1

    def take(rows, columns):
        nonlocal at
        at += rows * columns
        return data[at - rows * columns:at].reshape(rows, columns)

    for _ in range(int(data[0])):
        n, p, q, k = (int(v) for v in take(1, 4)[0])
        X = take(n, p).astype(np.float64)
        Y = take(n, q).astype(np.float64)
        W0 = take(p, q).astype(np.float64)
        ranks = take(1, k)[0]
        print(" ".join("%.9f" % v for v in least_losses(X, Y, W0, ranks)))


main()
