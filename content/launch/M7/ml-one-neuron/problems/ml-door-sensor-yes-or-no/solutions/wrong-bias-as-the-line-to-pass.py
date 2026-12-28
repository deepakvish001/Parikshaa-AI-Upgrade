import sys
import numpy as np


def door_opens(X, w, b):
    z = X @ w - b
    opened = (z >= 0).astype(np.int64)
    return opened, int(opened.sum())


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, b = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        w = np.array(data[at:at + d], dtype=np.int64)
        at += d
        X = np.array(data[at:at + n * d], dtype=np.int64).reshape(n, d)
        at += n * d
        opened, times = door_opens(X, w, b)
        print(" ".join("%d" % v for v in opened))
        print("%d" % times)


main()
