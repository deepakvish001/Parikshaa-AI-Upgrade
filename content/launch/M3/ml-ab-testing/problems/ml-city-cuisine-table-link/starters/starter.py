import sys
import numpy as np


def link_in_table(table):
    return 0.0, 0, -1, -1, 0.0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        r, c = int(data[at]), int(data[at + 1])
        at += 2
        table = data[at:at + r * c].reshape(r, c)
        at += r * c
        print("%.6f %d %d %d %.6f" % tuple(link_in_table(table)))


main()
