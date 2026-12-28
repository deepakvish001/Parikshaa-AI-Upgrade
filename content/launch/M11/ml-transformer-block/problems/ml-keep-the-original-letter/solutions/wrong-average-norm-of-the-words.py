import sys
import numpy as np


def two_stacks(x, W):
    a, b = x, x
    norms = np.empty((2, len(W)))
    for l, M in enumerate(W):
        a = np.tanh(a @ M)
        b = b + np.tanh(b @ M)
        norms[0, l] = np.sqrt((a * a).sum())
        norms[1, l] = np.sqrt((b * b).sum(axis=1)).mean()
    return a, b, norms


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
