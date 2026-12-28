import sys
import numpy as np


def windowed_outputs(Q, K, V, s, w):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m, s, w = (int(x) for x in data[at:at + 5])
        at += 5
        tables = []
        for width in (d, d, m):
            tables.append(np.array(data[at:at + n * width], dtype=np.float64).reshape(n, width))
            at += n * width
        for row in windowed_outputs(tables[0], tables[1], tables[2], s, w):
            print(" ".join("%.6f" % x for x in row))


main()
