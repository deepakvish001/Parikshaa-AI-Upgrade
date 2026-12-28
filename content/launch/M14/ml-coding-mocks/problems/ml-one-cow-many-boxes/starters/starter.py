import sys
import numpy as np


def kept_boxes(boxes, scores, kinds, floor, limit, most):
    return []


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, floor, limit, most = int(data[at]), float(data[at + 1]), int(data[at + 2]), int(data[at + 3])
        at += 4
        rows = np.array(data[at:at + 6 * n], dtype=np.float64).reshape(n, 6)
        at += 6 * n
        boxes = rows[:, :4].astype(np.int64)
        kept = kept_boxes(boxes, rows[:, 4].copy(), rows[:, 5].astype(np.int64), floor, limit, most)
        print(" ".join(str(z) for z in [len(kept)] + list(kept)))


main()
