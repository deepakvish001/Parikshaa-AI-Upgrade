import sys
import numpy as np


def two_knobs(X, v, g, dY):
    length = np.sqrt((v * v).sum(axis=1, keepdims=True))
    unit = v / length
    Y = X @ (g[:, None] * unit).T
    r = dY.T @ X
    along = (r * unit).sum(axis=1)
    rest = r - along[:, None] * unit
    return Y, along, g[:, None] / length * rest


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, columns):
        nonlocal at
        part = np.array(data[at:at + rows * columns], dtype=np.float64).reshape(rows, columns)
        at += rows * columns
        return part

    for _ in range(int(data[0])):
        N, K, D = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        g = table(1, K)[0]
        v, X, dY = table(K, D), table(N, D), table(N, K)
        Y, for_g, for_v = two_knobs(X, v, g, dY)
        for part in (np.reshape(Y, (N, K)), np.reshape(for_g, (1, K)), np.reshape(for_v, (K, D))):
            for row in part:
                print(" ".join("%.7f" % a for a in row))


main()
