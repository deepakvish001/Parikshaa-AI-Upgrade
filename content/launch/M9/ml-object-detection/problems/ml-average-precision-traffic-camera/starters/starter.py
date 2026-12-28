import sys
import numpy as np


def camera_map(truths, found, scores, classes, lines, mode):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        nt, nd, classes, nl = (int(v) for v in data[at:at + 4])
        mode = data[at + 4]
        at += 5
        lines = np.array(data[at:at + nl], dtype=np.float64)
        at += nl
        truths = np.array(data[at:at + 7 * nt], dtype=np.int64).reshape(nt, 7)
        at += 7 * nt
        raw = np.array(data[at:at + 7 * nd], dtype=np.float64).reshape(nd, 7)
        at += 7 * nd
        table, mean = camera_map(truths, raw[:, :6].astype(np.int64), raw[:, 6].copy(), classes, lines, mode)
        for row in table:
            print(" ".join("%.8f" % v for v in row))
        print("%.8f" % mean)


main()
