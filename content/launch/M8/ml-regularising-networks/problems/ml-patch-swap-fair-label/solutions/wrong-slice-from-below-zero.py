import sys
import numpy as np


def patch_photos(photos, labels, classes, partner, boxes, mode, fill):
    n, height, width = photos.shape
    r, c, h, w = boxes[:, :, None].transpose(1, 0, 2)
    top, left = r - h // 2, c - w // 2
    ys, xs = np.arange(height), np.arange(width)
    in_rows = (ys >= top) & (ys < top + h)
    in_cols = (xs >= left) & (xs < left + w)
    inside = np.zeros(photos.shape, dtype=bool)
    for i in range(n):
        a, b = int(top[i, 0]), int(left[i, 0])
        inside[i, a:a + int(h[i, 0]), b:b + int(w[i, 0])] = True
    eye = np.eye(classes)
    if mode == "cover":
        return np.where(inside, fill, photos), eye[labels]
    share = inside.mean(axis=(1, 2))[:, None]
    mixed = np.where(inside, photos[partner], photos)
    return mixed, (1 - share) * eye[labels] + share * eye[labels[partner]]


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
