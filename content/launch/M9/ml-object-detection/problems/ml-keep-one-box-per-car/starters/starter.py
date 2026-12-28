import sys
import numpy as np


def thin_boxes(boxes, scores, labels, mode, iou_line, sigma, cut):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, mode = int(data[at]), data[at + 1]
        iou_line, sigma, cut = (float(v) for v in data[at + 2:at + 5])
        at += 5
        rows = np.array(data[at:at + 6 * n], dtype=np.float64).reshape(n, 6)
        at += 6 * n
        res = thin_boxes(rows[:, :4].copy(), rows[:, 4].copy(), rows[:, 5].astype(np.int64), mode, iou_line, sigma, cut)
        print(" ".join("%.6f" % v for v in res) if n else "-")


main()
