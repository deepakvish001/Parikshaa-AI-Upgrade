import sys
import numpy as np


def world_totals(base, scores):
    n = len(base)
    signs = 1.0 - 2.0 * ((np.arange(2 ** n)[:, None] >> np.arange(n)) & 1)
    return signs @ (scores - base).T.astype(np.float64)


def lucky_best(base, scores):
    n = len(base)
    totals = np.abs(world_totals(base, scores))
    real = totals[0].copy()
    top = totals.max(axis=1)
    own = (totals >= real).sum(axis=0)
    full = len(top) - np.searchsorted(np.sort(top), real, side="left")
    order = np.argsort(-real, kind="stable")
    rest = np.maximum.accumulate(totals[:, order[::-1]], axis=1)[:, ::-1]
    counts = (rest >= real[order]).sum(axis=0)
    step = np.empty(len(scores), dtype=np.int64)
    step[order] = np.maximum.accumulate(counts)
    return top.mean() / n, real.max() / n, own, full, step


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        base = data[at:at + n].copy()
        at += n
        scores = data[at:at + n * m].reshape(m, n).copy()
        at += n * m
        luck, best, own, full, step = lucky_best(base, scores)
        print("%.6f %.6f" % (luck, best))
        for row in (own, full, step):
            print(" ".join("%d" % v for v in row))


main()
