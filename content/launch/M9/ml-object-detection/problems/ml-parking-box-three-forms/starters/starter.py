import sys
import numpy as np


def convert_boxes(boxes, have, want, width, height):
    pass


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
