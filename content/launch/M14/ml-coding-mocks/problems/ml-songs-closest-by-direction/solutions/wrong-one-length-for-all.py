import sys
import numpy as np


def closest_songs(table, query, k):
    lengths = np.full(len(table), np.linalg.norm(table))
    below = lengths * np.linalg.norm(query)
    score = np.divide(table @ query, below, out=np.zeros(len(table)), where=below > 0)
    score = np.round(score, 9)
    order = np.argsort(-score, kind="stable")[:k]
    return order, score[order]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, d, k = (int(v) for v in data[at:at + 3])
        at += 3
        query = data[at:at + d]
        at += d
        table = data[at:at + n * d].reshape(n, d)
        at += n * d
        rows, score = closest_songs(table, query, k)
        print(" ".join(str(int(i)) for i in rows))
        print(" ".join("%.6f" % s for s in score))


main()
