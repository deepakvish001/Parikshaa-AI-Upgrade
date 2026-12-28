import sys
import numpy as np


def two_orders(x, M, W1, W2, gain, shift, eps, times):
    def norm(v, k):
        mu = v.mean(axis=-1, keepdims=True)
        var = ((v - mu) ** 2).mean(axis=-1, keepdims=True)
        return gain[k] * (v - mu) / np.sqrt(var + eps) + shift[k]

    def think(v):
        return np.maximum(v @ W1, 0.0) @ W2

    a = b = x
    for _ in range(times):
        a = norm(a + M @ a, 0)
        a = norm(a + think(a), 1)
        b = norm(b, 0)
        b = b + M @ b
        b = norm(b, 1)
        b = b + think(b)
    return a, b


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=np.float64).reshape(shape)

    for _ in range(int(data[0])):
        T, d, h, times = (int(v) for v in data[at:at + 4])
        eps = float(data[at + 4])
        at += 5
        x = take(T, d)
        M = take(T, T)
        W1 = take(d, h)
        W2 = take(h, d)
        gain = take(2, d)
        shift = take(2, d)
        for part in two_orders(x, M, W1, W2, gain, shift, eps, times):
            for row in np.asarray(part):
                print(" ".join("%.6f" % v for v in row))


main()
