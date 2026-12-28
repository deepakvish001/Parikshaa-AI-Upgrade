import sys
import numpy as np


def leaf_columns(X, c):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, c = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        for row in leaf_columns(X, c).tolist():
            print(" ".join("%.6f" % v for v in row))


main()
