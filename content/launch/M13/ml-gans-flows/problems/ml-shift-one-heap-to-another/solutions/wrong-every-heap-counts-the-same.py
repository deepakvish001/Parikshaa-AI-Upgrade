import sys
import numpy as np


def shift_cost(x, a, y, b):
    a, b = np.ones(len(x), dtype=np.int64), np.ones(len(y), dtype=np.int64)
    left, right = np.argsort(x), np.argsort(y)
    total_a, total_b = int(a.sum()), int(b.sum())
    # both running sums on the common scale total_a * total_b, in whole numbers
    steps_a = np.cumsum(a[left]) * total_b
    steps_b = np.cumsum(b[right]) * total_a
    cuts = np.unique(np.concatenate((steps_a, steps_b)))
    share = np.diff(cuts, prepend=0) / (total_a * total_b)
    # the first running sum that reaches a cut owns the piece before it
    gap = x[left][np.searchsorted(steps_a, cuts)] - y[right][np.searchsorted(steps_b, cuts)]
    return float(share @ np.abs(gap)), float(np.sqrt(share @ gap ** 2))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        x = np.array(data[at:at + n], dtype=np.float64)
        a = np.array(data[at + n:at + 2 * n], dtype=np.int64)
        at += 2 * n
        y = np.array(data[at:at + m], dtype=np.float64)
        b = np.array(data[at + m:at + 2 * m], dtype=np.int64)
        at += 2 * m
        print("%.6f %.6f" % shift_cost(x, a, y, b))


main()
