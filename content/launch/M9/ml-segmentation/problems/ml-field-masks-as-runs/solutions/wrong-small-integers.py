import sys
import numpy as np


def to_runs(mask):
    flat = mask.T.ravel()
    change = np.flatnonzero(flat[1:] != flat[:-1]) + 1
    ends = np.concatenate(([0], change, [flat.size]))
    runs = np.diff(ends)
    if flat[0] == 1:
        runs = np.concatenate(([0], runs))
    return runs


def to_mask(runs, H, W):
    values = np.arange(len(runs)) % 2
    return np.repeat(values, runs).reshape(W, H).T


def compare_runs(a, b):
    ends_a, ends_b = np.cumsum(a, dtype=np.int32), np.cumsum(b, dtype=np.int32)
    ends = np.unique(np.concatenate(([0], ends_a, ends_b)))
    start, length = ends[:-1], np.diff(ends)
    in_a = np.searchsorted(ends_a, start, side="right") % 2 == 1
    in_b = np.searchsorted(ends_b, start, side="right") % 2 == 1
    area_a, area_b = int(a[1::2].sum()), int(b[1::2].sum())
    both = int(length[in_a & in_b].sum())
    some = area_a + area_b - both
    return area_a, area_b, both, both / some if some else 1.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        kind, x, y = data[at], int(data[at + 1]), int(data[at + 2])
        at += 3
        if kind == "E":
            mask = np.array(data[at:at + x * y], dtype=np.int64).reshape(x, y)
            at += x * y
            print(" ".join(str(int(v)) for v in to_runs(mask)))
        elif kind == "D":
            n = int(data[at])
            runs = np.array(data[at + 1:at + 1 + n], dtype=np.int64)
            at += 1 + n
            for row in np.asarray(to_mask(runs, x, y)).tolist():
                print(" ".join(str(int(v)) for v in row))
        else:
            a = np.array(data[at:at + x], dtype=np.int64)
            b = np.array(data[at + x:at + x + y], dtype=np.int64)
            at += x + y
            area_a, area_b, both, iou = compare_runs(a, b)
            print("%d %d %d %.6f" % (area_a, area_b, both, iou))


main()
