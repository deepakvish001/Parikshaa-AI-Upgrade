import sys
import numpy as np


def row_shares(scores):
    top = scores.max(axis=1, keepdims=True)
    power = np.exp(scores - top)
    total = power.sum(axis=1, keepdims=True)
    return power / power.sum(axis=0, keepdims=True), -(top + np.log(total))[:, 0]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        scores = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        shares, shift = row_shares(scores)
        for row, c in zip(shares, shift):
            print(" ".join("%.9f" % x for x in row), "%.9f" % c)


main()
