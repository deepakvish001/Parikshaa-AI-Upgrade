import sys
import numpy as np


def report(marks, p):
    cut = np.percentile(marks, p, method="lower")
    above = int((marks > cut).sum())
    return marks.mean(), marks.std(ddof=1), cut, above


def main():
    d = sys.stdin.read().split()
    i = 1
    for _ in range(int(d[0])):
        s, p = int(d[i]), int(d[i + 1])
        marks = np.array(d[i + 2:i + 2 + s], dtype=np.int64)
        i += 2 + s
        mean, sd, cut, above = report(marks, p)
        print("%.4f %.4f %.4f %d" % (mean, sd, cut, above))


main()
