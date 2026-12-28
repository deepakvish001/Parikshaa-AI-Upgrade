import sys
import numpy as np


def song_memory(X, h0, W, U, b):
    def squash(a):
        return 1 / (1 + np.exp(-np.clip(a, -500, 500)))

    h = h0
    opened = np.zeros(len(X))
    for t in range(X.shape[1]):
        x = X[:, t]
        z = squash(x @ W[0] + h @ U[0] + b[0])
        r = squash(x @ W[1] + h @ U[1] + b[1])
        c = np.tanh(x @ W[2] + (r * h) @ U[2] + b[2])
        h = z * h + (1 - z) * c
        opened += z.mean(axis=1)
    return h, opened / X.shape[1]


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        part = np.array(data[at:at + size], dtype=np.float64).reshape(shape)
        at += size
        return part

    for _ in range(int(data[0])):
        n, T, d, k = (int(v) for v in data[at:at + 4])
        at += 4
        X, h0, W, U, b = take(n, T, d), take(n, k), take(3, d, k), take(3, k, k), take(3, k)
        h, opened = song_memory(X, h0, W, U, b)
        table = np.column_stack([np.asarray(h).reshape(n, k), np.asarray(opened).reshape(n)])
        for row in table:
            print(" ".join("%.6f" % v for v in row))


main()
