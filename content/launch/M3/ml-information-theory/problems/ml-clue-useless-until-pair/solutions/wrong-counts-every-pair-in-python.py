import sys
import numpy as np
from math import log2
from collections import Counter


def info(xs, ys):
    n = len(ys)
    both, x, y = Counter(zip(xs, ys)), Counter(xs), Counter(ys)
    return sum(c / n * log2(c * n / (x[a] * y[b])) for (a, b), c in both.items())


def best_clue_pair(clues, card):
    m = clues.shape[1]
    cols = [clues[:, j].tolist() for j in range(m)]
    card = card.tolist()
    best = None
    for a in range(m):
        for b in range(a + 1, m):
            v = info(list(zip(cols[a], cols[b])), card)
            if best is None or v > best[0] + 1e-9:
                best = (v, a, b)
    v, a, b = best
    p, q = info(cols[a], card), info(cols[b], card)
    return a, b, p, q, v - p, v


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        rows = np.array(data[at:at + n * (m + 1)], dtype=np.int64).reshape(n, m + 1)
        at += n * (m + 1)
        a, b, *bits = best_clue_pair(rows[:, :m].copy(), rows[:, m].copy())
        print("%d %d" % (a, b), " ".join("%.9f" % x for x in bits))


main()
