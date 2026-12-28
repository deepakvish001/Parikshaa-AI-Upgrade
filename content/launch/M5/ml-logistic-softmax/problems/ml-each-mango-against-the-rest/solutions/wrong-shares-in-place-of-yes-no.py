import sys
import numpy as np


def sort_mangoes(X, kind, K, steps, rate, X_new):
    n, d = X.shape
    A = np.hstack([np.ones((n, 1)), X])
    Y = (kind[:, None] == np.arange(1, K + 1)).astype(float)
    W = np.zeros((d + 1, K))
    for _ in range(steps):
        E = np.exp(A @ W - (A @ W).max(axis=1, keepdims=True))
        P = E / E.sum(axis=1, keepdims=True)
        W -= rate * (A.T @ (P - Y)) / n
    Z = W[0] + X_new @ W[1:]
    best = Z.max(axis=1)
    first = np.argmax(Z >= best[:, None] - 1e-9, axis=1) + 1
    return np.where(best < 0, 0, first), best


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, K, m, steps = map(int, data[at:at + 5])
        rate = float(data[at + 5])
        at += 6
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        X_new = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        kinds, best = sort_mangoes(table[:, :d], table[:, d].astype(np.int64), K, steps, rate, X_new)
        for k, s in zip(kinds, best):
            print("%d %.9f" % (k, s))


main()
