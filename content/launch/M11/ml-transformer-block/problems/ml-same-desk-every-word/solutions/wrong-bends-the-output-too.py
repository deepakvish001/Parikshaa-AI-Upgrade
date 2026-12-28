import sys
import numpy as np


def desk_work(x, W1, b1, W2, b2):
    mid = np.maximum(x @ W1 + b1, 0.0)
    asleep = int((mid == 0).all(axis=(0, 1)).sum())
    return np.maximum(mid @ W2 + b2, 0.0), asleep


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=np.float64).reshape(shape)

    for _ in range(int(data[0])):
        B, T, d, h = (int(v) for v in data[at:at + 4])
        at += 4
        x = take(B, T, d)
        W1 = take(d, h)
        b1 = take(h)
        W2 = take(h, d)
        b2 = take(d)
        y, asleep = desk_work(x, W1, b1, W2, b2)
        for row in np.asarray(y).reshape(B * T, d):
            print(" ".join("%.6f" % v for v in row))
        print(int(asleep))


main()
