import sys
import numpy as np


def overlap_tables(a, b):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        a = np.array(data[at:at + 4 * n], dtype=np.float64).reshape(n, 4)
        at += 4 * n
        b = np.array(data[at:at + 4 * m], dtype=np.float64).reshape(m, 4)
        at += 4 * m
        for table in overlap_tables(a, b):
            for row in table:
                print(" ".join("%.7f" % v for v in row))


main()
