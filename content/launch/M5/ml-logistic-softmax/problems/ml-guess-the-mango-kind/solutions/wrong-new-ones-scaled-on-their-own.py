import sys
import numpy as np


def guess_kinds(X, kind, K, X_new):
    mean, spread = X.mean(axis=0), X.std(axis=0)
    spread = np.where(spread > 1e-9 * (1 + np.abs(mean)), spread, 1.0)
    A = np.hstack([np.ones((len(X), 1)), (X - mean) / spread])
    own = X_new.std(axis=0)
    B = np.hstack([np.ones((len(X_new), 1)), (X_new - X_new.mean(axis=0)) / np.where(own > 1e-9, own, 1.0)])
    Y = (kind[:, None] == np.arange(1, K + 1)).astype(float)
    W = np.zeros((A.shape[1], K))
    speed = np.zeros_like(W)
    for _ in range(300):
        Z = A @ W
        P = np.exp(Z - Z.max(axis=1, keepdims=True))
        P /= P.sum(axis=1, keepdims=True)
        speed = 0.9 * speed - 0.2 * (A.T @ (P - Y) / len(X) + 0.001 * W)
        W += speed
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
