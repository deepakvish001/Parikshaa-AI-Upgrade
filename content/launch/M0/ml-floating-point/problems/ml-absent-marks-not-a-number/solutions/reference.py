import sys
import numpy as np


def subject_averages(marks):
    good = np.isfinite(marks)
    counts = good.sum(axis=0)
    totals = np.where(good, marks, 0.0).sum(axis=0)
    return totals / np.maximum(counts, 1), counts


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        marks = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        means, counts = subject_averages(marks)
        print(" ".join("%.6f" % v for v in means))
        print(" ".join("%d" % c for c in counts))


main()
