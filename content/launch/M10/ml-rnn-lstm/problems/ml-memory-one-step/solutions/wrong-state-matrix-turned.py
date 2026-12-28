import sys
import numpy as np


def remember_step(x, h, W, U, b):
    return np.tanh(x @ W + h @ U.T + b)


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
        n, d, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        x, h, W, U, b = take(n, d), take(n, k), take(d, k), take(k, k), take(k)
        new = np.asarray(remember_step(x, h, W, U, b)).reshape(n, k)
        for row in new:
            print(" ".join("%.6f" % v for v in row))


main()
