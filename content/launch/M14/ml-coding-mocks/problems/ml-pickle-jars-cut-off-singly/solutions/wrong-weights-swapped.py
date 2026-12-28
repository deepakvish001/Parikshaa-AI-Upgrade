import sys
import numpy as np


def mix(counts):
    """Mix of each row of counts. This function is right."""
    share = counts / counts.sum(axis=1, keepdims=True)
    return 1.0 - (share ** 2).sum(axis=1)


def best_cut(x, y, kinds):
    n, d = x.shape
    hot = np.eye(kinds)[y]
    best = (-1, 0.0, mix(hot.sum(axis=0, keepdims=True))[0])
    if n == 1:
        return best
    low = np.inf
    size = np.arange(1, n)
    for c in range(d):
        order = np.argsort(x[:, c], kind="stable")
        v = x[order, c]
        left = np.cumsum(hot[order], axis=0)[:-1]
        right = hot.sum(axis=0) - left
        score = ((n - size) * mix(left) + size * mix(right)) / n
        score[v[1:] == v[:-1]] = np.inf
        if score.min() < low - 1e-9:
            low = score.min()
            i = int(np.argmax(score <= low + 1e-9))
            best = (c, (v[i] + v[i + 1]) / 2, score[i])
    return best


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, kinds = (int(z) for z in data[at:at + 3])
        at += 3
        x = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.int64)
        at += n
        print("%d %.6f %.6f" % best_cut(x, y, kinds))


main()
