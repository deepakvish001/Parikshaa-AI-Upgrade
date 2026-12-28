import sys
import numpy as np


def error_bars(X, z):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, z = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        for row in error_bars(X, z):
            print("%.8f %.8f %.8f %.8f" % tuple(row))


main()
