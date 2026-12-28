import sys
import numpy as np


def make_anchors(rows, cols, stride, scales, ratios):
    root = np.sqrt(ratios)
    w = (scales[:, None] * np.ones_like(root)[None, :]).ravel()
    h = (scales[:, None] * ratios[None, :]).ravel()
    shapes = np.stack([-w, -h, w, h], axis=1) / 2
    cy, cx = np.meshgrid((np.arange(rows) + 0.5) * stride, (np.arange(cols) + 0.5) * stride, indexing="ij")
    cx, cy = cx.ravel(), cy.ravel()
    middles = np.stack([cx, cy, cx, cy], axis=1)
    anchors = (middles[:, None, :] + shapes[None, :, :]).reshape(-1, 4)
    size = np.array([cols * stride, rows * stride])
    inside = (anchors[:, :2] >= -1e-6).all(axis=1) & (anchors[:, 2:] <= size + 1e-6).all(axis=1)
    return anchors, inside


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        rows, cols, stride, ns, nr = [int(x) for x in data[at:at + 5]]
        at += 5
        scales = np.array(data[at:at + ns], dtype=np.float64)
        at += ns
        ratios = np.array(data[at:at + nr], dtype=np.float64)
        at += nr
        anchors, inside = make_anchors(rows, cols, stride, scales, ratios)
        for row, k in zip(anchors, inside):
            print("%.6f %.6f %.6f %.6f %d" % (row[0], row[1], row[2], row[3], k))


main()
