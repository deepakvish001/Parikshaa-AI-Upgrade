import sys
import numpy as np


def best_question(X, y):
    """The best (feature, threshold) for the loans of one node, or None."""
    n = len(y)
    order = np.argsort(X, axis=0, kind="stable")
    x = np.take_along_axis(X, order, axis=0)
    ones = np.cumsum(y[order], axis=0)
    n_left = np.arange(1, n)[:, None]
    n_right = n - n_left
    q_left = ones[:-1] / n_left
    q_right = (ones[-1] - ones[:-1]) / n_right
    gini_left = 2 * q_left * (1 - q_left)
    gini_right = 2 * q_right * (1 - q_right)
    score = (gini_left + gini_right) / 2 + 10.0 * (np.minimum(n_left, n_right) <= 2)
    score = np.where(x[1:] > x[:-1], score, np.inf).T
    if not np.isfinite(score).any():
        return None
    first = int(np.argmax(score.ravel() < score.min() + 1e-9))
    feature, i = divmod(first, n - 1)
    return feature, (x[i, feature] + x[i + 1, feature]) / 2


def build_tree(X, y, max_depth):
    n, ones = len(y), int(y.sum())
    question = None
    if max_depth > 0 and 0 < ones < n:
        question = best_question(X, y)
    if question is None:
        return [(-1, 0.0, n, ones)]
    feature, threshold = question
    left = X[:, feature] <= threshold
    return ([(feature, threshold, n, ones)]
            + build_tree(X[left], y[left], max_depth - 1)
            + build_tree(X[~left], y[~left], max_depth - 1))


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, p, deep = (int(v) for v in data[at:at + 3])
        at += 3
        table = data[at:at + n * (p + 1)].reshape(n, p + 1)
        at += n * (p + 1)
        nodes = build_tree(table[:, :p], table[:, p], deep)
        print(len(nodes))
        for feature, threshold, many, ones in nodes:
            print("%d %.1f %d %d" % (feature, threshold, many, ones))


main()
