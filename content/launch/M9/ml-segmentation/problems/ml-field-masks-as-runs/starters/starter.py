import sys
import numpy as np


def to_runs(mask):
    pass


def to_mask(runs, H, W):
    pass


def compare_runs(a, b):
    pass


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
