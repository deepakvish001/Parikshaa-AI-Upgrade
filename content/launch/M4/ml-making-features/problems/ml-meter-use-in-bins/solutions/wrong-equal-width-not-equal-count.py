import sys
import numpy as np


def use_in_bins(old, new, q):
    borders = np.unique(np.round(np.linspace(old.min(), old.max(), q + 1), 6))
    groups = np.searchsorted(borders[1:-1], new, side="right")
    return borders, groups


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        old = np.array(data[at:at + n], dtype=np.float64)
        at += n
        new = np.array(data[at:at + m], dtype=np.float64)
        at += m
        borders, groups = use_in_bins(old, new, q)
        print(" ".join("%.6f" % b for b in borders))
        print(" ".join("%d" % g for g in groups))


main()
