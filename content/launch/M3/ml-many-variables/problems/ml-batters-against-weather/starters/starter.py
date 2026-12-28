import sys
import numpy as np


def match_strength(X, Y):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, p, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        X = np.array(data[at:at + n * p], dtype=np.float64).reshape(n, p)
        at += n * p
        Y = np.array(data[at:at + n * q], dtype=np.float64).reshape(n, q)
        at += n * q
        for row in match_strength(X, Y):
            print(" ".join("%.6f" % v for v in row))


main()
