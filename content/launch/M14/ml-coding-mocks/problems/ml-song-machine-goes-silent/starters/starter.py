import sys
import numpy as np


def chances(scores):
    """Softmax of a 1-D array. This function is right."""
    e = np.exp(scores - scores.max())
    return e / e.sum()


def pick_word(scores, p, u):
    order = np.argsort(-scores, kind="stable")
    q = chances(scores)[order]
    keep = np.cumsum(q) <= p + 1e-9
    order, q = order[keep], q[keep]
    run = np.cumsum(q)
    hit = np.nonzero(run > u + 1e-9)[0]
    if len(hit) == 0:
        return -1, 0.0
    return int(order[hit[0]]), q[hit[0]]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, p, u = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        scores = np.array(data[at:at + n], dtype=np.float64)
        at += n
        print("%d %.6f" % pick_word(scores, p, u))


main()
