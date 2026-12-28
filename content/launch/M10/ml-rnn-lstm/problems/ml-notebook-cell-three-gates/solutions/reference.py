import sys
import numpy as np


def sigmoid(a):
    return 1 / (1 + np.exp(-np.clip(a, -500, 500)))


def read_notes(X, h0, c0, W, U, b):
    h, c = h0, c0
    for t in range(X.shape[1]):
        a = X[:, t] @ W + h @ U + b
        forget, write, content, show = np.split(a, 4, axis=1)
        c = sigmoid(forget) * c + sigmoid(write) * np.tanh(content)
        h = sigmoid(show) * np.tanh(c)
    return h, c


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
        X, h0, c0 = take(n, T, d), take(n, k), take(n, k)
        W, U, b = take(d, 4 * k), take(k, 4 * k), take(4 * k)
        h, c = read_notes(X, h0, c0, W, U, b)
        for row in np.hstack([np.asarray(h).reshape(n, k), np.asarray(c).reshape(n, k)]):
            print(" ".join("%.6f" % v for v in row))


main()
