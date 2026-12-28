import sys
import numpy as np


def seat_counts(n, k):
    pass


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, k = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        lines, groups = seat_counts(n, k)
        print("%d %d" % (lines, groups))


main()
