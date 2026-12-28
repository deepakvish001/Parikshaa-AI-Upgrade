import sys
import numpy as np


def badge_table(houses, k):
    table = np.zeros((len(houses), max(1, houses.max() + 1)), dtype=np.int64)
    rows = np.flatnonzero(houses >= 0)
    table[rows, houses[rows]] = 1
    return table


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        houses = np.array(data[at:at + n], dtype=np.int64)
        at += n
        for row in badge_table(houses, k):
            print(" ".join("%d" % v for v in row))


main()
