import sys
import numpy as np


def mark_sheet(marks, weights, must, need, top):
    return np.zeros(marks.shape[1]), np.zeros(marks.shape[2])


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, c, top, need = (int(x) for x in data[at:at + 4])
        at += 4
        weights, must = data[at:at + c], data[at + c:at + 2 * c]
        at += 2 * c
        marks = data[at:at + 2 * n * c].reshape(2, n, c)
        at += 2 * n * c
        for row in mark_sheet(marks, weights, must, need, top):
            print(" ".join("%.6f" % x for x in row))


main()
