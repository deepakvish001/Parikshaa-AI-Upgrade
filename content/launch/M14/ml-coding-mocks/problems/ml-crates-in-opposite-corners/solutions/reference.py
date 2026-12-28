import sys
import numpy as np


def overlap_table(first, second):
    left = np.maximum(first[:, None, 0], second[None, :, 0])
    top = np.maximum(first[:, None, 1], second[None, :, 1])
    right = np.minimum(first[:, None, 2], second[None, :, 2])
    bottom = np.minimum(first[:, None, 3], second[None, :, 3])
    both = np.maximum(right - left, 0) * np.maximum(bottom - top, 0)
    size_a = (first[:, 2] - first[:, 0]) * (first[:, 3] - first[:, 1])
    size_b = (second[:, 2] - second[:, 0]) * (second[:, 3] - second[:, 1])
    total = size_a[:, None] + size_b[None, :] - both
    return np.divide(both, total, out=np.zeros(both.shape), where=total > 0)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        first = data[at:at + 4 * m].reshape(m, 4)
        at += 4 * m
        second = data[at:at + 4 * n].reshape(n, 4)
        at += 4 * n
        for row in overlap_table(first, second):
            print(" ".join("%.6f" % v for v in row))


main()
