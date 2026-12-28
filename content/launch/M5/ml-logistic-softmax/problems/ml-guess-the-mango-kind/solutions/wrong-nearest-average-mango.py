import sys
import numpy as np


def guess_kinds(X, kind, K, X_new):
    mean, spread = X.mean(axis=0), X.std(axis=0)
    spread = np.where(spread > 1e-9 * (1 + np.abs(mean)), spread, 1.0)
    A, B = (X - mean) / spread, (X_new - mean) / spread
    middle = np.full((K, X.shape[1]), np.inf)
    for k in range(K):
        if np.any(kind == k + 1):
            middle[k] = A[kind == k + 1].mean(axis=0)
    far = ((B[:, None, :] - middle) ** 2).sum(axis=2)
    return np.argmin(far, axis=1) + 1


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, K, m = map(int, data[at:at + 4])
        at += 4
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        X_new = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        answer = guess_kinds(table[:, :d], table[:, d].astype(np.int64), K, X_new)
        print(" ".join("%d" % k for k in np.asarray(answer).ravel()))


main()
