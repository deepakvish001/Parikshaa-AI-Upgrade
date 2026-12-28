import sys
import numpy as np


def quietest(share, scores, points):
    if scores.shape[1] == 1:
        return 0.0, 0.0, 0.0
    up = np.exp(scores - scores.max(axis=1, keepdims=True))
    pi = up / up.sum(axis=1, keepdims=True)
    size = (1.0 - pi) ** 2 + (pi ** 2).sum(axis=1, keepdims=True) - pi ** 2
    weight = share[:, None] * pi * size
    best = float(share @ ((pi * size * points).sum(axis=1) / (pi * size).sum(axis=1)))
    average = (pi * points).sum(axis=1, keepdims=True)
    mean = share[:, None] * pi * (points - average)
    fixed = (mean ** 2).sum()
    return best, (weight * points ** 2).sum() - fixed, (weight * (points - best) ** 2).sum() - fixed


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, k = int(data[at]), int(data[at + 1])
        at += 2
        share = np.array(data[at:at + m], dtype=np.float64)
        at += m
        cells = np.array(data[at:at + 2 * m * k], dtype=np.float64).reshape(2, m, k)
        at += 2 * m * k
        best, plain, quiet = quietest(share, cells[0], cells[1])
        print("%.8f %.8f %.8f" % (best, plain, quiet))


main()
