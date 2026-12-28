import sys
import numpy as np


def links_left(X, lam):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, lam = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        for row in links_left(X, lam):
            print(" ".join("%.6f" % (round(v, 6) + 0.0) for v in row))


main()
