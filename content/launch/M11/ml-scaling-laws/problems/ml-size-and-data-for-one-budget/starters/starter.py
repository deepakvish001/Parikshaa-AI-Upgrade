import sys
import numpy as np


def split_budget(E, A, alpha, B, beta, C, sizes):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        E, A, alpha, B, beta, C = [float(x) for x in data[at:at + 6]]
        m = int(data[at + 6])
        at += 7
        sizes = np.array(data[at:at + m], dtype=np.float64)
        at += m
        n, d, loss, grow, extra = split_budget(E, A, alpha, B, beta, C, sizes)
        print("%.6f %.6f %.6f %.6f" % (np.log10(n), np.log10(d), loss, grow))
        print(" ".join("%.6f" % x for x in extra))


main()
