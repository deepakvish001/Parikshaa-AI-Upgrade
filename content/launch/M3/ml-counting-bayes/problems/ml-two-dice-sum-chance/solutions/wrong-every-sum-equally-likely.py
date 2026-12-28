import sys
import numpy as np


def reach_chance(a, b, s):
    first = np.arange(1, a + 1)
    second = np.arange(1, b + 1)
    sums = first[:, None] + second[None, :]
    return np.count_nonzero(np.arange(2, a + b + 1) >= s) / (a + b - 1)


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        a, b, s = (int(v) for v in data[1 + 3 * i:4 + 3 * i])
        print("%.6f" % reach_chance(a, b, s))


main()
