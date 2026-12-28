import sys
import numpy as np


def totals_and_averages(marks):
    totals = marks.sum(axis=1)
    averages = marks.sum(axis=0) / marks.shape[1]
    return totals, averages


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        marks = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        totals, averages = totals_and_averages(marks)
        print(" ".join("%.6f" % v for v in totals))
        print(" ".join("%.6f" % v for v in averages))


main()
