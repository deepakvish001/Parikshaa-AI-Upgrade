import sys
import numpy as np


def empty_share(lengths, b):
    n = len(lengths)
    starts = np.arange(0, n, b)
    rows = np.minimum(b, n - starts)

    def share(row):
        longest = np.maximum.reduceat(row, starts)
        slots = longest * rows
        return float(np.mean((slots - np.add.reduceat(row, starts)) / slots))

    return share(lengths), share(np.sort(lengths))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, b = int(data[at]), int(data[at + 1])
        at += 2
        lengths = np.array(data[at:at + n], dtype=np.int64)
        at += n
        given, tidy = empty_share(lengths, b)
        print("%.6f %.6f" % (given, tidy))


main()
