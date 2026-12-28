import sys
import numpy as np


def rain_tables(counts):
    joint = counts / counts.sum()
    totals = counts.sum(axis=1, keepdims=True)
    given = np.where(totals == 0, 1 / counts.shape[1], counts / np.where(totals == 0, 1, totals))
    return joint, joint.sum(axis=1), joint.sum(axis=0), given


def show(row):
    print(" ".join("%.6f" % v for v in row))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        r, c = int(data[at]), int(data[at + 1])
        at += 2
        counts = np.array(data[at:at + r * c], dtype=np.int64).reshape(r, c)
        at += r * c
        joint, rows, cols, given = rain_tables(counts)
        for row in joint:
            show(row)
        show(rows)
        show(cols)
        for row in given:
            show(row)


main()
