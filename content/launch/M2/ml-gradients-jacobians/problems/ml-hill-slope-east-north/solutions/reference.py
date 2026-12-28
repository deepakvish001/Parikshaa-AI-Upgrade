import sys
import numpy as np


def two_slopes(coef, points):
    a, b, c, d, e, g = coef
    x = points[:, 0]
    y = points[:, 1]
    east = 2 * a * x + b * y + d
    north = b * x + 2 * c * y + e
    return np.column_stack((east, north))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        coef = np.array(data[at + 1:at + 7], dtype=np.float64)
        at += 7
        points = np.array(data[at:at + 2 * n], dtype=np.float64).reshape(n, 2)
        at += 2 * n
        for east, north in two_slopes(coef, points):
            print("%.6f %.6f" % (east, north))


main()
