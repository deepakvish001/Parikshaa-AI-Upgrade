import sys
import numpy as np


def patch_photos(photos, labels, classes, partner, boxes, mode, fill):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, height, width, classes = (int(x) for x in data[at:at + 4])
        mode, fill = data[at + 4], int(data[at + 5])
        at += 6
        size = n * height * width
        photos = np.array(data[at:at + size], dtype=np.int64).reshape(n, height, width)
        at += size
        labels = np.array(data[at:at + n], dtype=np.int64)
        at += n
        partner = np.array(data[at:at + n], dtype=np.int64)
        at += n
        boxes = np.array(data[at:at + 4 * n], dtype=np.int64).reshape(n, 4)
        at += 4 * n
        mixed, targets = patch_photos(photos, labels, classes, partner, boxes, mode, fill)
        for i in range(n):
            print(" ".join("%d" % v for v in np.asarray(mixed[i]).reshape(-1)))
            print(" ".join("%.8f" % v for v in targets[i]))


main()
