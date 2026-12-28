import sys
import numpy as np


def trace_boat(z, x0, v0, px, pv, q, r):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        x0, v0, px, pv, q, r = (float(x) for x in data[at + 1:at + 7])
        at += 7
        z = np.array(data[at:at + n], dtype=np.float64)
        at += n
        where, score = trace_boat(z, x0, v0, px, pv, q, r)
        print(" ".join("%.6f" % x for x in where) + " %.6f" % score)


main()
