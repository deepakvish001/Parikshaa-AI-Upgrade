import sys
import numpy as np


def photo_views(photos, pad, starts, flips, weights, bias):
    n, height, width = photos.shape
    padded = np.pad(photos, ((0, 0), (pad, pad), (pad, pad)))
    ys, xs = np.arange(height), np.arange(width)
    steps = np.where(flips[:, :, None] == 1, xs[::-1], xs)
    rows = starts[:, :, 0, None] + ys
    cols = starts[:, :, 1, None] + xs
    cols = np.where(flips[:, :, None] == 1, width + 2 * pad - 1 - cols, cols)
    which = np.arange(n)[:, None, None, None]
    views = padded[which, rows[:, :, :, None], cols[:, :, None, :]]
    scores = views.reshape(n, -1, height * width) @ weights.T + bias
    scores = scores - scores.max(axis=2, keepdims=True)
    chances = np.exp(scores)
    chances = chances / chances.sum(axis=2, keepdims=True)
    return views, chances.mean(axis=1)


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
