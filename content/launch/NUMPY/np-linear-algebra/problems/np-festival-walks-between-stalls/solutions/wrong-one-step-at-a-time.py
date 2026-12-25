import sys

import numpy as np

MOD = 1000003


def walk_counts(xy, R, k):
    diff = xy[:, None, :] - xy[None, :, :]
    step = ((diff ** 2).sum(axis=2) <= R * R).astype(np.int64)
    np.fill_diagonal(step, 0)
    row = np.zeros(len(xy), dtype=np.int64)
    row[0] = 1
    for _ in range(k):
        row = row @ step % MOD
    return row


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, R, k = int(next(data)), int(next(data)), int(next(data))
        xy = np.array([int(next(data)) for _ in range(2 * n)], dtype=np.int64).reshape(n, 2)
        print(*walk_counts(xy, R, k).tolist())


main()
