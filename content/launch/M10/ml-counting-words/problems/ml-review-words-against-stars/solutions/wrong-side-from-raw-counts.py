import sys
import numpy as np


def telling_words(X, happy, k):
    present = (X > 0).astype(np.int64)
    n = len(happy)
    a = happy @ present
    b = present.sum(axis=0) - a
    c = happy.sum() - a
    d = n - a - b - c
    cross = a * d - b * c
    totals = (a + b) * (c + d) * (a + c) * (b + d)
    score = np.where(totals > 0, n * cross ** 2 / np.maximum(totals, 1), 0.0)
    score = np.round(score, 9)
    side = np.where(cross == 0, 0, np.sign(a - b))
    order = np.argsort(-score, kind="stable")[:k]
    return order, score[order], side[order]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, V, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        happy = np.array(data[at:at + n], dtype=np.int64)
        at += n
        X = (np.frombuffer("".join(data[at:at + n]).encode(), dtype=np.uint8) - 48).astype(np.int64).reshape(n, V)
        at += n
        for w, s, side in zip(*telling_words(X, happy, k)):
            print("%d %.6f %d" % (w, s, side))


main()
