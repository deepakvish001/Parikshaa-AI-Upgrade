import sys
import numpy as np


def photo_views(photos, pad, starts, flips, weights, bias):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, height, width, pad, views, classes = (int(v) for v in data[at:at + 6])
        at += 6
        size = height * width
        photos = np.array(data[at:at + n * size], dtype=np.int64).reshape(n, height, width)
        at += n * size
        plan = np.array(data[at:at + 3 * n * views], dtype=np.int64).reshape(n, views, 3)
        at += 3 * n * views
        weights = np.array(data[at:at + classes * size], dtype=np.float64).reshape(classes, size)
        at += classes * size
        bias = np.array(data[at:at + classes], dtype=np.float64)
        at += classes
        seen, chances = photo_views(photos, pad, plan[:, :, :2], plan[:, :, 2], weights, bias)
        for i in range(n):
            for view in seen[i]:
                print(" ".join("%d" % v for v in np.asarray(view).reshape(-1)))
            print(" ".join("%.8f" % v for v in chances[i]))


main()
