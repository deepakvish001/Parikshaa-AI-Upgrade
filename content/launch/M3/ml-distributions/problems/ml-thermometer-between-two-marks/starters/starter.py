import sys
import math
import numpy as np


def between_marks(mean, sd, first, second):
    # TODO: your code here
    return np.zeros(len(first)), np.zeros(len(first))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, mean, sd = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        first = np.array(data[at:at + n], dtype=np.float64)
        at += n
        second = np.array(data[at:at + n], dtype=np.float64)
        at += n
        for row in between_marks(mean, sd, first, second):
            print(" ".join("%.9e" % x for x in row))


main()
