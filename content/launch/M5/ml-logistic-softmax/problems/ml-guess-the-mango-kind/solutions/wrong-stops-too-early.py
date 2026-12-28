import sys
import numpy as np


def guess_kinds(X, kind, K, X_new):
    mean, spread = X.mean(axis=0), X.std(axis=0)
    spread = np.where(spread > 1e-9 * (1 + np.abs(mean)), spread, 1.0)
    A = np.hstack([np.ones((len(X), 1)), (X - mean) / spread])
    B = np.hstack([np.ones((len(X_new), 1)), (X_new - mean) / spread])
    Y = (kind[:, None] == np.arange(1, K + 1)).astype(float)
    W = np.zeros((A.shape[1], K))
    for _ in range(30):
        Z = A @ W
        P = np.exp(Z - Z.max(axis=1, keepdims=True))
        P /= P.sum(axis=1, keepdims=True)
        W -= 0.1 * (A.T @ (P - Y)) / len(X)
    return np.argmax(B @ W, axis=1) + 1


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
