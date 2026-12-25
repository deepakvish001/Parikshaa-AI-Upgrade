import sys
import numpy as np


def sack_report(weights, limits, w, b):
    size = len(limits) + 1
    grade = np.searchsorted(limits, weights, side="right")
    counts = np.bincount(grade, minlength=size)
    totals = np.bincount(grade, weights=weights, minlength=size).astype(np.int64)
    bars = np.histogram(weights, bins=np.arange(b + 1) * w)[0]
    return counts, totals, bars


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(data[0]):
        n, m, w, b = data[at:at + 4].tolist()
        weights = data[at + 4:at + 4 + n]
        limits = data[at + 4 + n:at + 4 + n + m]
        at += 4 + n + m
        for line in sack_report(weights, limits, w, b):
            print(*line.tolist())


main()
