import sys
import numpy as np


def memory_reach(X, h0, W, U, b, floor):
    pass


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
        T, d, k, floor = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        X, h0, W, U, b = take(T, d), take(k), take(d, k), take(k, k), take(k)
        sizes, lag = memory_reach(X, h0, W, U, b, floor)
        print(int(lag))
        print(" ".join("%.6e" % v for v in np.asarray(sizes).reshape(T + 1)))


main()
