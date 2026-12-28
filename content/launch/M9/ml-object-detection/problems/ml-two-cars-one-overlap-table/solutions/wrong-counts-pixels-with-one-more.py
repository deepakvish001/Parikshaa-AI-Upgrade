import sys
import numpy as np


def overlap_tables(a, b):
    p, q = a[:, None, :], b[None, :, :]
    shared = np.minimum(p[..., 2:], q[..., 2:]) - np.maximum(p[..., :2], q[..., :2])
    shared = np.maximum(shared, 0).prod(axis=2)
    area_a = (a[:, 2] - a[:, 0] + 1) * (a[:, 3] - a[:, 1] + 1)
    area_b = (b[:, 2] - b[:, 0] + 1) * (b[:, 3] - b[:, 1] + 1)
    union = area_a[:, None] + area_b[None, :] - shared
    outer = np.maximum(p[..., 2:], q[..., 2:]) - np.minimum(p[..., :2], q[..., :2])
    outer = outer.prod(axis=2)
    iou = np.divide(shared, union, out=np.zeros_like(union), where=union > 0)
    gap = np.divide(outer - union, outer, out=np.zeros_like(outer), where=outer > 0)
    return iou, iou - gap


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        a = np.array(data[at:at + 4 * n], dtype=np.float64).reshape(n, 4)
        at += 4 * n
        b = np.array(data[at:at + 4 * m], dtype=np.float64).reshape(m, 4)
        at += 4 * m
        for table in overlap_tables(a, b):
            for row in table:
                print(" ".join("%.7f" % v for v in row))


main()
