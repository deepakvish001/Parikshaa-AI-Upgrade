import sys
import numpy as np


def make_anchors(rows, cols, stride, scales, ratios):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        rows, cols, stride, ns, nr = [int(x) for x in data[at:at + 5]]
        at += 5
        scales = np.array(data[at:at + ns], dtype=np.float64)
        at += ns
        ratios = np.array(data[at:at + nr], dtype=np.float64)
        at += nr
        anchors, inside = make_anchors(rows, cols, stride, scales, ratios)
        for row, k in zip(anchors, inside):
            print("%.6f %.6f %.6f %.6f %d" % (row[0], row[1], row[2], row[3], k))


main()
