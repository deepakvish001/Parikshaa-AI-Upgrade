import sys
import numpy as np


def lonely_scores(X, k):
    n = len(X)
    square = np.zeros((n, n), dtype=np.int64)
    for column in X.T.astype(np.int64):
        step = column[:, None] - column
        square += step * step
    np.fill_diagonal(square, np.iinfo(np.int64).max)
    limit = np.partition(square, k - 1, axis=1)[:, k - 1]
    near = np.zeros((n, n), dtype=bool)
    np.put_along_axis(near, np.argsort(square, axis=1, kind="stable")[:, :k], True, axis=1)
    radius = np.sqrt(limit)
    count = near.sum(axis=1)
    np.fill_diagonal(square, 0)
    reach = np.maximum(np.sqrt(square), radius)
    reach *= near
    room = reach.sum(axis=1) / count
    room[room == 0] = 0.5
    return room * (near @ (1 / room)) / count


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        X = np.array(data[at:at + n * d], dtype=np.int64).reshape(n, d)
        at += n * d
        print(" ".join("%.6f" % v for v in lonely_scores(X, k)))


main()
