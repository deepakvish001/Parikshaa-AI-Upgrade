import sys
import numpy as np


def read_back(area, shown, m):
    n = len(area)
    _, code, size = np.unique(area, return_inverse=True, return_counts=True)
    down = size + 0.0 + m
    total = np.bincount(code, weights=shown) * down
    lone = size == 1
    left = np.where(lone, 1, size - 1)
    if lone.any():
        average = shown[lone[code]][0]
    else:
        average = (total / left).sum() / (n + (size * m / left).sum())
    sums = (total - size * m * average) / left
    spend = sums[code] + m * average - shown * down[code]
    if lone.any():
        rest = n * average - sums[~lone].sum()
        spend[lone[code]] = rest if lone.sum() == 1 else np.nan
    return spend


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        area = np.array(data[at:at + n], dtype=np.int64)
        at += n
        shown = np.array(data[at:at + n], dtype=np.float64)
        at += n
        print(" ".join("unknown" if v != v else "%.6f" % v for v in read_back(area, shown, m).tolist()))


main()
