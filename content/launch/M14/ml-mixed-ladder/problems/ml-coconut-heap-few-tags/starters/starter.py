import sys
import numpy as np


def fit_two_kinds(weight, tag, rounds, floor):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, rounds, floor = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        weight = np.array(data[at:at + n], dtype=np.float64)
        at += n
        tag = np.array(data[at:at + n], dtype=np.int64)
        at += n
        print("%.6f %.6f %.6f %.6f %.6f %.6f" % tuple(fit_two_kinds(weight, tag, rounds, floor)))


main()
