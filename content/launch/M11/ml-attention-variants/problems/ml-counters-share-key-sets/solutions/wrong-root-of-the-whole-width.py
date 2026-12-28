import sys
import numpy as np


def shared_attention(X, WQ, WK, WV, H, G):
    n, s = X.shape[0], WQ.shape[1] // H
    Q = (X @ WQ).reshape(n, H, s).transpose(1, 0, 2)
    K = (X @ WK).reshape(n, G, s).transpose(1, 0, 2)
    V = (X @ WV).reshape(n, G, s).transpose(1, 0, 2)
    K = np.repeat(K, H // G, axis=0)
    V = np.repeat(V, H // G, axis=0)
    scores = Q @ K.transpose(0, 2, 1) / np.sqrt(H * s)
    scores = np.where(np.tri(n, dtype=bool), scores, -np.inf)
    scores -= scores.max(axis=-1, keepdims=True)
    weights = np.exp(scores)
    weights /= weights.sum(axis=-1, keepdims=True)
    return (weights @ V).transpose(1, 0, 2).reshape(n, H * s)


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        part = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return part

    for _ in range(int(data[0])):
        n, d, H, G, s = (int(x) for x in data[at:at + 5])
        at += 5
        X = table(n, d)
        WQ = table(d, H * s)
        WK = table(d, G * s)
        WV = table(d, G * s)
        for row in shared_attention(X, WQ, WK, WV, H, G):
            print(" ".join("%.6f" % v for v in row))


main()
