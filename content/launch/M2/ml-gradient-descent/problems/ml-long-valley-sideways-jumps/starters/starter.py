import sys
import numpy as np


def valley_report(a, b, w0, c, s, k):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, s, k = int(data[at]), float(data[at + 1]), int(data[at + 2])
        at += 3
        rows = np.array(data[at:at + 4 * d], dtype=np.float64).reshape(4, d)
        at += 4 * d
        a, b, w0, c = rows
        print("%d %.9f %.9f %.9f" % valley_report(a, b, w0, c, s, k))


main()
