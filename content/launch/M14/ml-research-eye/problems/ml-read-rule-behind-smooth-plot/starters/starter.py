import sys
import numpy as np


def start_gaps(y, steps, points):
    # the smallest gap of each start, and its factor
    return np.zeros(3), np.full(3, 0.1)


def read_plot(y, steps, points, asked):
    gaps, factors = start_gaps(y, steps, points)
    # TODO: name the rule, then draw its curve at the asked rows
    return gaps, 0, factors[0], np.zeros(len(asked))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, r, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        steps = np.array(data[at:at + r], dtype=np.int64)
        at += r
        points = np.array(data[at:at + r], dtype=np.float64)
        at += r
        asked = np.array(data[at:at + q], dtype=np.int64)
        at += q
        gaps, start, w, values = read_plot(y, steps, points, asked)
        print(" ".join("%.6f" % g for g in gaps))
        print("%d %.3f" % (start, w))
        print(" ".join("%.6f" % v for v in values))


main()
