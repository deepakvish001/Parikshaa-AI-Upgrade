import sys
import numpy as np


def seat_counts(n, k):
    lines, orders = 1, 1
    for chair in range(k):
        lines *= n - chair
        orders *= chair + 1
        if lines == 0:
            return 0, 0
    lines = int(np.prod(np.arange(n - k + 1, n + 1, dtype=np.int64)))
    return lines, lines // orders


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, k = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        lines, groups = seat_counts(n, k)
        print("%d %d" % (lines, groups))


main()
