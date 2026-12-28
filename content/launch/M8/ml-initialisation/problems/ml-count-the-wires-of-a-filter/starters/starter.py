import sys
import numpy as np


def count_wires(shape, kind, groups, rule):
    return 0, 0, 0.0


def main():
    rows = sys.stdin.read().split("\n")
    for row in rows[1:int(rows[0]) + 1]:
        w = row.split()
        shape = tuple(int(x) for x in w[3:])
        print("%d %d %.6f" % count_wires(shape, w[0], int(w[2]), w[1]))


main()
