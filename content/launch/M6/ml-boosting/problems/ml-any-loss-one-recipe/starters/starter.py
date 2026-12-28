import sys
import numpy as np


def one_round(kind, p, y, F, leaf, L):
    return np.zeros(len(y)), np.zeros(L)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        kind, p, n, L = data[at], float(data[at + 1]), int(data[at + 2]), int(data[at + 3])
        at += 4
        y = np.array(data[at:at + n], dtype=np.float64)
        F = np.array(data[at + n:at + 2 * n], dtype=np.float64)
        leaf = np.array(data[at + 2 * n:at + 3 * n], dtype=np.int64)
        at += 3 * n
        pulls, steps = one_round(kind, p, y, F, leaf, L)
        print(" ".join("%.6f" % x for x in pulls))
        print(" ".join("%.6f" % x for x in steps))


main()
