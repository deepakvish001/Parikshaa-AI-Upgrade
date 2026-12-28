import sys
import numpy as np


def dance_shares(X, W1, b1, W2, b2):
    # this program is broken: find out why and repair it
    A = np.maximum(X @ W1 + b1.reshape(-1, 1), 0.0)
    Z = A @ W2 + b2
    E = np.exp(Z - Z.max(axis=1, keepdims=True))
    total = E.sum(axis=1)
    return E / total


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
        n, d, h, c = (int(v) for v in data[at:at + 4])
        at += 4
        X, W1, b1, W2, b2 = take(n, d), take(d, h), take(h), take(h, c), take(c)
        for row in dance_shares(X, W1, b1, W2, b2):
            print(" ".join("%.8f" % v for v in row))


main()
