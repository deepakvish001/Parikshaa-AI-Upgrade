import sys
import numpy as np


def share_the_gap(base, usual, flats):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        f, n, base = (int(x) for x in data[at:at + 3])
        at += 3
        rows = np.array(data[at:at + (f + 1) * n], dtype=np.float64).reshape(f + 1, n)
        at += (f + 1) * n
        for row in share_the_gap(base, rows[0], rows[1:]):
            print(" ".join("%.6f" % v for v in row))


main()
