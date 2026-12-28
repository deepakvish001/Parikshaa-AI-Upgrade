import sys
import numpy as np


def net_slopes(X, Y, W1, b1, W2, b2):
    return 0.0, np.zeros(W1.shape), np.zeros(b1.shape), np.zeros(W2.shape), np.zeros(b2.shape)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m, k, p, q = (int(v) for v in data[at:at + 6])
        at += 6
        arrays = []
        for shape in ((n, d), (n, k), (d, m), (p,), (m, k), (q,)):
            size = int(np.prod(shape))
            arrays.append(np.array(data[at:at + size], dtype=np.float64).reshape(shape))
            at += size
        loss, *slopes = net_slopes(*arrays)
        print("%.6f" % loss)
        for slope, array in zip(slopes, arrays[2:]):
            if np.shape(slope) != array.shape:
                print("wrong shape")
                continue
            for row in np.atleast_2d(slope).tolist():
                print(" ".join("%.6f" % v for v in row))


main()
