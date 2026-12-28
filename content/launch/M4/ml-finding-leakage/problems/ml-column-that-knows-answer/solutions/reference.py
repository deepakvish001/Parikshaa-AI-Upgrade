import sys
import numpy as np


def column_scores(table, late, p):
    n = len(late)
    ones = int(late.sum())
    order = np.argsort(table, axis=0, kind="stable")
    x = np.take_along_axis(table, order, axis=0)
    seen = np.cumsum(late[order], axis=0)
    left = np.arange(1, n + 1).reshape(-1, 1)
    right = (left - seen) + (ones - seen)
    real = np.ones(x.shape, dtype=bool)
    real[:-1] = x[1:] != x[:-1]
    right = np.where(real, right, ones)
    best = np.maximum(right.max(axis=0), n - right.min(axis=0))
    common = max(ones, n - ones)
    best = np.maximum(best, common)
    wrong = n - common
    suspects = np.flatnonzero((wrong > 0) & (100 * (n - best) <= p * wrong))
    return common / n, best / n, suspects


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, d, p = data[at:at + 3].tolist()
        at += 3
        table = data[at:at + n * d].reshape(n, d).copy()
        at += n * d
        late = data[at:at + n].copy()
        at += n
        base, scores, suspects = column_scores(table, late, p)
        suspects = [int(j) for j in suspects]
        out.append("%.6f" % base)
        out.append(" ".join("%.6f" % x for x in scores))
        out.append(" ".join(map(str, suspects)) if suspects else "-1")
    print("\n".join(out))


main()
