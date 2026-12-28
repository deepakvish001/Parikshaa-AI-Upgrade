import sys
import numpy as np


def cut_blame(X, Y, W, U, b, v, k):
    pass


def main():
    data = sys.stdin.read().split()
    at = 0

    def take(*shape, kind=np.float64):
        nonlocal at
        size = int(np.prod(shape))
        part = np.array(data[at:at + size], dtype=kind).reshape(shape)
        at += size
        return part

    for _ in range(int(take(1)[0])):
        N, T, D, H, k = (int(v) for v in take(5))
        X = take(N, T, D)
        Y = take(N, T)
        W, U, b, v = take(D, H), take(H, H), take(H), take(H)
        cut, gap = cut_blame(X, Y, W, U, b, v, k)
        print("%.6f" % gap)
        for row in cut:
            print(" ".join("%.6f" % x for x in row))


main()
