import sys
import numpy as np


def mean_ap(rel, lengths, totals, k):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        q, k = int(data[at]), int(data[at + 1])
        at += 2
        lengths = data[at:at + q].copy()
        at += q
        totals = data[at:at + q].copy()
        at += q
        size = int(lengths.sum())
        rel = data[at:at + size].copy()
        at += size
        mean, used = mean_ap(rel, lengths, totals, k)
        print("%.6f %d" % (mean, used))


main()
