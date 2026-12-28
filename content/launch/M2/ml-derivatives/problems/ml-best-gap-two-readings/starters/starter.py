import sys
import numpy as np


def best_gaps(eps, m2, m3, lo, hi):
    pass


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    table = np.array(data[1:1 + 5 * n], dtype=np.float64).reshape(n, 5)
    out = best_gaps(*(table[:, j].copy() for j in range(5)))
    for row in out:
        print("%.9f %.9f %.9f %.9f" % tuple(row))


main()
