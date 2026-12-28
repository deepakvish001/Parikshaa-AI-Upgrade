import sys
import numpy as np


def two_ranges(k, n, z):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        r, z = int(data[at]), float(data[at + 1])
        at += 2
        k = np.array(data[at:at + r], dtype=np.int64)
        at += r
        n = np.array(data[at:at + r], dtype=np.int64)
        at += r
        a, b, c, d = two_ranges(k, n, z)
        for i in range(r):
            print("%.9f %.9f %.9f %.9f" % (a[i], b[i], c[i], d[i]))


main()
