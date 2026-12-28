import sys
import numpy as np


def gap_of_the_line(X, y, w, b):
    length = np.sqrt((w * w).sum())
    along = X @ w
    signed = y * (along + b)
    gap = signed.min()
    rows = np.flatnonzero(signed == gap)
    lowest_pass = along[y == 1].min()
    highest_fail = along[y == -1].max()
    new_b = -(along[y == 1].mean() + along[y == -1].mean()) / 2
    best_gap = (lowest_pass - highest_fail) / 2 / length
    return gap / length, rows, new_b, best_gap


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, d, b = (int(v) for v in data[at:at + 3])
        at += 3
        w = data[at:at + d].copy()
        at += d
        table = data[at:at + n * (d + 1)].reshape(n, d + 1)
        at += n * (d + 1)
        gap, rows, new_b, best_gap = gap_of_the_line(table[:, :d].copy(), table[:, d].copy(), w, b)
        print("%.9f %.9f %.9f" % (gap, new_b, best_gap))
        print(" ".join(str(int(i)) for i in rows))


main()
