import sys
import numpy as np


def world_totals(base, scores):
    # row 0: the real world
    return np.zeros((2 ** len(base), len(scores)))


def lucky_best(base, scores):
    totals = world_totals(base, scores)
    # TODO: luck, best and the three counts
    none = np.zeros(len(scores), dtype=np.int64)
    return 0.0, 0.0, none, none, none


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
