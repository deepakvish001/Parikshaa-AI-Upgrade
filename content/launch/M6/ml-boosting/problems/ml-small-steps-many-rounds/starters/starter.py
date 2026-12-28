import sys
import numpy as np


def gap_after(gap, rows, rate, lam, M, tol):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k = int(data[at])
        rate, lam, rounds, tol = float(data[at + 1]), float(data[at + 2]), int(data[at + 3]), float(data[at + 4])
        at += 5
        gap = np.array(data[at:at + k], dtype=np.float64)
        at += k
        rows = np.array(data[at:at + k], dtype=np.int64)
        at += k
        left, need = gap_after(gap, rows, rate, lam, rounds, tol)
        print(" ".join("%.9f" % v for v in left))
        print(" ".join("%d" % v for v in need))


main()
