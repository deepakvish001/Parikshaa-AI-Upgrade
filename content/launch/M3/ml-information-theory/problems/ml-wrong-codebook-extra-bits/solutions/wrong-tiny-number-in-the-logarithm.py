import sys
import numpy as np


def old_book_cost(new_counts, old_counts):
    sent = new_counts > 0
    p = new_counts[sent] / new_counts.sum()
    q = old_counts[sent] / old_counts.sum() + 1e-12
    old = np.sum(p * np.log2(1 / q))
    best = np.sum(p * np.log2(1 / p))
    return old, old - best


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k = int(data[at])
        new_counts = np.array(data[at + 1:at + 1 + k], dtype=np.int64)
        old_counts = np.array(data[at + 1 + k:at + 1 + 2 * k], dtype=np.int64)
        at += 1 + 2 * k
        old, wasted = old_book_cost(new_counts, old_counts)
        print("%.6f %.6f" % (old, wasted))


main()
