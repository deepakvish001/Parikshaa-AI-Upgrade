import sys
import numpy as np


def redrawn_averages(marks, times, seed):
    n = len(marks)
    rng = np.random.default_rng(seed)
    picks = np.array([rng.permutation(n) for _ in range(times)])
    averages = marks[picks].mean(axis=1)
    return averages.min(), np.median(averages), averages.max()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, times, seed = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        marks = np.array(data[at:at + n], dtype=np.int64)
        at += n
        low, middle, high = redrawn_averages(marks, times, seed)
        print("%.6f %.6f %.6f" % (low, middle, high))


main()
