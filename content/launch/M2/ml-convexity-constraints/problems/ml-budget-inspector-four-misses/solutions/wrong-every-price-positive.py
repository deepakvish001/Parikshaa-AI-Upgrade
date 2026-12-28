import sys
import numpy as np


def inspect(Q, q, A, b, E, f, X, U, V):
    over = X @ A.T - b
    off = X @ E.T - f
    rules = np.maximum(over.max(axis=1, initial=0.0), np.abs(off).max(axis=1, initial=0.0))
    sign = np.maximum((0.0 - U).max(axis=1, initial=0.0), (0.0 - V).max(axis=1, initial=0.0))
    slack = np.abs(U * over).max(axis=1, initial=0.0)
    slope = np.abs(X @ (Q + Q.T) / 2 + q + U @ A + V @ E).max(axis=1)
    misses = np.stack([rules, sign, slack, slope], axis=1)
    fails = misses > 1e-7
    first = np.where(fails.any(axis=1), np.argmax(fails, axis=1), 4)
    return misses, first


def main():
    names = ["rules", "sign", "slack", "slope", "best"]
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        d, m, p, K = (int(z) for z in data[at:at + 4])
        at += 4
        parts = []
        for rows, width in ((d, d), (1, d), (m, d + 1), (p, d + 1), (K, d + m + p)):
            parts.append(data[at:at + rows * width].reshape(rows, width))
            at += rows * width
        Q, q, limits, exact, P = parts
        misses, first = inspect(Q, q[0], limits[:, :d], limits[:, d], exact[:, :d], exact[:, d],
                                P[:, :d], P[:, d:d + m], P[:, d + m:])
        for row, k in zip(misses, first):
            print(" ".join("%.9f" % z for z in row), names[int(k)])


main()
