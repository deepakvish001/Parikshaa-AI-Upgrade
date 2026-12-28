import sys
import numpy as np


def total_growth(gains):
    return np.exp(np.log1p(gains).sum(axis=1)) - 1


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        gains = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        print(" ".join("%.12e" % v for v in total_growth(gains)))


main()
