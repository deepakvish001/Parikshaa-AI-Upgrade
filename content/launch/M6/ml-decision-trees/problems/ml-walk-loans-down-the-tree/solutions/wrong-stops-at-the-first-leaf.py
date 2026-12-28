import sys
import numpy as np


def walk_down(X, feature, threshold, left, right, value):
    n = X.shape[0]
    at = np.zeros(n, dtype=np.int64)
    asked = np.zeros(n, dtype=np.int64)
    moving = np.arange(n)
    while moving.size:
        here = at[moving]
        inner = left[here] != -1
        if not inner.all():
            break
        moving, here = moving[inner], here[inner]
        small = X[moving, feature[here]] <= threshold[here]
        at[moving] = np.where(small, left[here], right[here])
        asked[moving] += 1
    return value[at], asked


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        nodes = np.array(data[at:at + 5 * m], dtype=np.float64).reshape(m, 5)
        at += 5 * m
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        feature, left, right = (nodes[:, c].astype(np.int64) for c in (0, 2, 3))
        answers, asked = walk_down(X, feature, nodes[:, 1].copy(), left, right, nodes[:, 4].copy())
        print("\n".join("%.6f %d" % (a, q) for a, q in zip(answers.tolist(), asked.tolist())))


main()
