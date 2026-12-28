import sys
import numpy as np


def match_anchors(iou, low, high):
    pass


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
