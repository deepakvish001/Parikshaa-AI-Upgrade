import sys
import numpy as np


def two_stacks(x, W):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=np.float64).reshape(shape)

    for _ in range(int(data[0])):
        L, T, d = (int(v) for v in data[at:at + 3])
        at += 3
        x = take(T, d)
        W = take(L, d, d)
        a, b, norms = two_stacks(x, W)
        for table in (a, b, norms):
            for row in np.asarray(table):
                print(" ".join("%.6f" % v for v in row))


main()
