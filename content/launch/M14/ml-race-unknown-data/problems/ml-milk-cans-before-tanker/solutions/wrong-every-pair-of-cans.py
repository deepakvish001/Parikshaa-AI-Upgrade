import sys
import numpy as np


def mark_cans(old, marks, new):
    n = len(old)
    ladder = np.sort(old, axis=0)
    a = np.stack([np.searchsorted(ladder[:, j], old[:, j]) for j in range(3)], axis=1) / n
    b = np.stack([np.searchsorted(ladder[:, j], new[:, j]) for j in range(3)], axis=1) / n
    out = []
    for i in range(0, len(b), 200):
        far = ((b[i:i + 200, None, :] - a[None, :, :]) ** 2).sum(axis=2)
        near = np.argpartition(far, 24, axis=1)[:, :25]
        out.append(marks[near].sum(axis=1) > 12)
    return np.concatenate(out).astype(int)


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
