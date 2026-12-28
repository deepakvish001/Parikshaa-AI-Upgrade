import sys
import numpy as np


def rank_quality(scores, fraud):
    levels, where = np.unique(scores, return_inverse=True)
    bad = np.bincount(where[fraud == 1], minlength=len(levels))
    good = np.bincount(where[fraud == 0], minlength=len(levels))
    p, n = int(bad.sum()), int(good.sum())
    if p == 0 or n == 0:
        return 0.5, 0.0
    below = np.cumsum(good) - good
    twice = int((bad * (2 * below + good)).sum())
    row = fraud[np.argsort(-scores, kind="stable")]
    caught = np.cumsum(row) / p
    false = np.cumsum(1 - row) / n
    gap = max(0.0, float((caught - false).max()))
    return twice / (2 * p * n), gap


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        scores = np.array(data[at:at + n], dtype=np.float64)
        at += n
        fraud = np.array(data[at:at + n], dtype=np.int64)
        at += n
        print("%.6f %.6f" % rank_quality(scores, fraud))


main()
