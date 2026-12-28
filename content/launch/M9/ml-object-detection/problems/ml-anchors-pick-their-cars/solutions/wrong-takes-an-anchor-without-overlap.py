import sys
import numpy as np


def match_anchors(iou, low, high):
    A, G = iou.shape
    if G == 0:
        return np.full(A, -1), np.zeros(0, dtype=np.int64)
    best = iou.argmax(axis=1)
    top = iou.max(axis=1)
    result = np.where(top >= high, best, np.where(top < low, -1, -2))
    anchor = iou.argmax(axis=0)
    value = iou.max(axis=0)
    order = np.lexsort((-np.arange(G), value))
    order = order[value[order] >= 0]
    for j in order:
        result[anchor[j]] = j
    return result, np.bincount(result[result >= 0], minlength=G)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        a, g, low, high = int(data[at]), int(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        at += 4
        iou = np.array(data[at:at + a * g], dtype=np.float64).reshape(a, g)
        at += a * g
        result, count = match_anchors(iou, low, high)
        print(" ".join(str(int(v)) for v in result))
        print(" ".join(str(int(v)) for v in count) if g else "none")


main()
