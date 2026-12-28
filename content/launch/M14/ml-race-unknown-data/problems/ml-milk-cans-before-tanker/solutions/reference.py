import sys
import numpy as np


def mark_cans(old, marks, new):
    n, b = len(old), 24
    votes = np.zeros((b, b, b))
    box_old, box_new = [], []
    for j in range(3):
        ladder = np.sort(old[:, j])
        box_old.append(np.searchsorted(ladder, old[:, j]) * b // n)
        box_new.append(np.minimum(np.searchsorted(ladder, new[:, j]) * b // n, b - 1))
    np.add.at(votes, tuple(box_old), 2 * marks - 1)
    # fewer old cans: more blur, so that a box hears enough votes
    for _ in range(max(2, round(0.3 * b * b / n ** 0.5))):
        for axis in range(3):
            v = np.moveaxis(votes, axis, 0)
            edge = np.zeros_like(v[:1])
            wide = np.concatenate((edge, v, edge))
            votes = np.moveaxis(wide[:-2] + 2 * wide[1:-1] + wide[2:], 0, axis)
    return (votes[tuple(box_new)] > 0).astype(np.int64)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 2
    for _ in range(int(data[0])):
        n, m = int(data[at + 2]), int(data[at + 3])
        at += 4
        rows = data[at:at + 4 * n].reshape(n, 4)
        at += 4 * n
        new = data[at:at + 3 * m].reshape(m, 3)
        at += 3 * m
        print(*np.asarray(mark_cans(rows[:, :3].copy(), rows[:, 3].copy(), new.copy())).tolist())


main()
