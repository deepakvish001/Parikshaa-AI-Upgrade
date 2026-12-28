import sys
import numpy as np


def convert_boxes(boxes, have, want, width, height):
    a, b, c, d = boxes.T
    if have == "corners":
        x1, y1, x2, y2 = a, b, c, d
    elif have == "centre":
        x1, y1, x2, y2 = a - c / 2, b - d / 2, a + c / 2, b + d / 2
    else:
        x1, y1, x2, y2 = a, b, a + c, b + d
    x1, x2 = np.clip(x1, 0, width), np.clip(x2, 0, width)
    y1, y2 = np.clip(y1, 0, height), np.clip(y2, 0, height)
    w, h = x2 - x1, y2 - y1
    keep = (w > 0) & (h > 0)
    if want == "corners":
        out = np.stack([x1, y1, x2, y2], axis=1)
    elif want == "centre":
        out = np.stack([x1 + w / 2, y1 + h / 2, w, h], axis=1)
    else:
        out = np.stack([x1, y1, w, h], axis=1)
    return np.where(keep[:, None], out, 0.0), keep


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, have, want = int(data[at]), data[at + 1], data[at + 2]
        width, height = int(data[at + 3]), int(data[at + 4])
        at += 5
        boxes = np.array(data[at:at + 4 * n], dtype=np.float64).reshape(n, 4)
        at += 4 * n
        out, keep = convert_boxes(boxes, have, want, width, height)
        for row, k in zip(out, keep):
            print("%.4f %.4f %.4f %.4f %d" % (row[0], row[1], row[2], row[3], k))


main()
