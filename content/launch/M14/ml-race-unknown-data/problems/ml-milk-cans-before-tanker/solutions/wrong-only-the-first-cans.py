import sys
import numpy as np


def mark_cans(old, marks, new):
    old, marks = old[:2000], marks[:2000]
    a, b = old.astype(np.float32), new.astype(np.float32)
    k = min(15, len(old))
    out = []
    for i in range(0, len(b), 500):
        far = (a * a).sum(axis=1) - 2 * (b[i:i + 500] @ a.T)
        near = np.argpartition(far, k - 1, axis=1)[:, :k]
        out.append(2 * marks[near].sum(axis=1) > k)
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
