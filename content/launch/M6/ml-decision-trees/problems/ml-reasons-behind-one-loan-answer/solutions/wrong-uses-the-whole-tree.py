import sys
import numpy as np


def reasons(x, feature, threshold, left, right, value):
    low = np.full(len(x), -1e6)
    high = np.full(len(x), 1e6)
    i = 0
    while left[i] != -1:
        j, limit = feature[i], threshold[i]
        if x[j] <= limit:
            high[j] = min(high[j], limit)
            i = left[i]
        else:
            low[j] = max(low[j], limit)
            i = right[i]
    for j, limit in zip(feature, threshold):
        if j >= 0 and x[j] <= limit:
            high[j] = min(high[j], limit)
        elif j >= 0:
            low[j] = max(low[j], limit)
    return value[i], low, high


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, m = int(data[at]), int(data[at + 1])
        at += 2
        nodes = np.array(data[at:at + 5 * m], dtype=np.float64).reshape(m, 5)
        at += 5 * m
        x = np.array(data[at:at + d], dtype=np.float64)
        at += d
        feature, left, right = (nodes[:, c].astype(np.int64) for c in (0, 2, 3))
        answer, low, high = reasons(x, feature, nodes[:, 1].copy(), left, right, nodes[:, 4].copy())
        print("%.6f" % answer)
        for lo, hi in zip(low.tolist(), high.tolist()):
            print("%.6f %.6f" % (lo, hi))


main()
