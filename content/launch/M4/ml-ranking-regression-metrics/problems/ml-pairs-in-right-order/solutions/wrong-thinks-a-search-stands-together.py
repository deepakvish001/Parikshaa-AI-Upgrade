import sys
import numpy as np



def same_pairs(keys):
    size = np.unique(keys, return_counts=True)[1].astype(np.int64)
    return int((size * (size - 1) // 2).sum())


def larger_before(v):
    full = 1
    while full < len(v):
        full *= 2
    v = np.concatenate((v, np.full(full - len(v), v.max(), dtype=np.int64)))
    found, w = 0, 1
    while w < full:
        v = v.reshape(-1, 2 * w)
        order = np.argsort(v, axis=1, kind="stable")
        right = order >= w
        left_seen = np.cumsum(~right, axis=1)
        found += int(((w - left_seen) * right).sum())
        v = np.take_along_axis(v, order, axis=1)
        w *= 2
    return found


def pair_order(search, grades, scores):
    s = np.concatenate(([0], np.cumsum(search[1:] != search[:-1]))).astype(np.int64)
    by_grade = s * (int(grades.max()) + 1) + grades
    by_score = s * (int(scores.max()) + 1) + scores
    by_both = by_grade * (int(scores.max()) + 1) + scores
    pairs = same_pairs(s) - same_pairs(by_grade)
    if pairs == 0:
        return 0, 0, 0, -1.0
    tied = same_pairs(by_score) - same_pairs(by_both)
    order = np.argsort(by_both, kind="stable")
    wrong = larger_before(by_score[order])
    right = pairs - tied - wrong
    return right, tied, pairs, (2 * right + tied) / (2 * pairs)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        search, grades, scores = data[at:at + 3 * n].reshape(3, n).copy()
        at += 3 * n
        print("%d %d %d %.6f" % pair_order(search, grades, scores))


main()
