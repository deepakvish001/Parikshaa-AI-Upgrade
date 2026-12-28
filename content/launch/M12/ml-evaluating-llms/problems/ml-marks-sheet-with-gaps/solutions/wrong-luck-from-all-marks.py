import sys
import numpy as np


def mark_sheet(marks, weights, must, need, top):
    given = marks >= 0
    count = given.sum(axis=0)
    seen = count > 0
    joint = np.where(given, marks, 0).sum(axis=0) / np.maximum(count, 1)
    live = seen @ weights
    score = (joint @ weights) / (top * np.maximum(live, 1))
    failed = ((must == 1) & (~seen | (joint < need))).any(axis=1)
    score = np.where(failed, 0.0, score)

    both = given[0] & given[1]
    m = both.sum(axis=0)
    levels = np.arange(top + 1)
    used = (marks[:, :, :, None] == levels).sum(axis=1)
    sizes = np.maximum(given.sum(axis=1), 1)
    luck = (used[0] * used[1]).sum(axis=1) * m * m / (sizes[0] * sizes[1])
    same = ((marks[0] == marks[1]) & both).sum(axis=0)
    room = m * m - luck
    agree = np.where(room > 0, (same * m - luck) / np.maximum(room, 1), np.where(m > 0, 1.0, 0.0))
    return score, agree


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, c, top, need = (int(x) for x in data[at:at + 4])
        at += 4
        weights, must = data[at:at + c], data[at + c:at + 2 * c]
        at += 2 * c
        marks = data[at:at + 2 * n * c].reshape(2, n, c)
        at += 2 * n * c
        for row in mark_sheet(marks, weights, must, need, top):
            print(" ".join("%.6f" % x for x in row))


main()
