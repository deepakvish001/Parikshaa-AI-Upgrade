import sys
import numpy as np


def three_errors(W, b, g):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        r, c, b, g = (int(v) for v in data[at:at + 4])
        at += 4
        W = np.array(data[at:at + r * c], dtype=np.float64).reshape(r, c)
        at += r * c
        print("%.9f %.9f %.9f" % tuple(three_errors(W, b, g)))


main()
