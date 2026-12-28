import sys
import numpy as np


def mark_cans(old, marks, new):
    mid, wide = old.mean(axis=0), old.std(axis=0) + 1e-9
    table = np.c_[np.ones(len(old)), (old - mid) / wide]
    w = np.linalg.lstsq(table, 2.0 * marks - 1, rcond=None)[0]
    return (np.c_[np.ones(len(new)), (new - mid) / wide] @ w > 0).astype(int)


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
        print(*mark_cans(rows[:, :3], rows[:, 3], new).tolist())


main()
