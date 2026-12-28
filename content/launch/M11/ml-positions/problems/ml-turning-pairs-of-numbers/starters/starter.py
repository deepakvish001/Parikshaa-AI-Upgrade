import sys
import numpy as np


def turn(X, pos, base):
    d = X.shape[1]
    angles = pos[:, None] / float(base) ** (np.arange(0, d, 2) / d)
    angles = np.concatenate([angles, angles], axis=1)
    partner = np.empty_like(X)
    partner[:, 0::2] = -X[:, 1::2]
    partner[:, 1::2] = X[:, 0::2]
    return X * np.cos(angles) + partner * np.sin(angles)


def turned_scores(Q, K, qpos, kpos, base):
    return turn(Q, qpos, base) @ turn(K, kpos, base).T


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(shape, kind):
        nonlocal at
        size = int(np.prod(shape))
        out = np.array(data[at:at + size], dtype=kind).reshape(shape)
        at += size
        return out

    for _ in range(int(data[0])):
        m, n, d, base = [int(x) for x in take((4,), np.int64)]
        qpos = take((m,), np.int64)
        kpos = take((n,), np.int64)
        Q = take((m, d), np.float64)
        K = take((n, d), np.float64)
        for row in turned_scores(Q, K, qpos, kpos, base):
            print(" ".join("%.6f" % x for x in row))


main()
