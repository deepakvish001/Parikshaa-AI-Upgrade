import sys
import numpy as np


def shrink_report(X, y, lams):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        lams = np.array(data[at:at + m], dtype=np.float64)
        at += m
        for row in shrink_report(X, y, lams):
            print(" ".join("%.9f" % v for v in row))


main()
