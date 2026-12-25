import sys

import numpy as np

MOD = 1000003


def walk_counts(xy, R, k):
    diff = xy[:, None, :] - xy[None, :, :]
    step = ((diff ** 2).sum(axis=2) <= R * R).astype(np.int64)
    np.fill_diagonal(step, 0)
    result = np.eye(len(xy), dtype=np.int64)
    while k:
        if k % 2:
            result = result @ step % MOD
        k //= 2
        step = step @ step % MOD
    return result[0]


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, R, k = int(next(data)), int(next(data)), int(next(data))
        xy = np.array([int(next(data)) for _ in range(2 * n)], dtype=np.int64).reshape(n, 2)
        print(*walk_counts(xy, R, k).tolist())


main()
