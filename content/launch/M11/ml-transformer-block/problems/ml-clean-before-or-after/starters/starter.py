import sys
import numpy as np


def two_orders(x, M, W1, W2, gain, shift, eps, times):
    return x, x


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
