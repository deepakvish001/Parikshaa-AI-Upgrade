import sys
import numpy as np


def quality(scores, labels, k):
    pass


def pushes(scores, labels, k, sigma):
    pass


def boost(scores, labels, sizes, leaves, M, k, sigma, rate, reg):
    pass


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        head = rows[at].split()
        Q, M, rounds, k = [int(v) for v in head[:4]]
        sigma, rate, reg = [float(v) for v in head[4:]]
        sizes = np.array(rows[at + 1].split(), dtype=np.int64)
        labels = np.array(rows[at + 2].split(), dtype=np.int64)
        scores = np.array(rows[at + 3].split(), dtype=np.float64)
        leaves = np.array([row.split() for row in rows[at + 4:at + 4 + rounds]], dtype=np.int64)
        at += 4 + rounds
        g, h, values, means = boost(scores, labels, sizes, leaves, M, k, sigma, rate, reg)
        for row in [g, h] + list(values) + [means]:
            print(" ".join("%.8f" % v for v in row))


main()
