import sys
import numpy as np


def score_shuffles(booth, packets, orders, k):
    n = len(booth)
    _, b = np.unique(booth, return_inverse=True)
    groups = int(b.max()) + 1
    b_sum = np.bincount(b, weights=packets)
    b_count = np.bincount(b)
    whole = float(packets.sum())
    scores = np.empty(len(orders))
    pile = np.empty(n, dtype=np.int64)
    for r, order in enumerate(orders):
        pile[order] = np.arange(n) % k
        cell = b * k + pile
        c_sum = np.bincount(cell, weights=packets, minlength=groups * k)
        c_count = np.bincount(cell, minlength=groups * k)
        p_sum = np.bincount(pile, weights=packets, minlength=k)
        p_count = np.bincount(pile, minlength=k)
        left = b_count[b] - c_count[cell]
        same = (b_sum[b] - c_sum[cell]) / np.maximum(left, 1)
        rest = ((whole - p_sum) / (n - p_count))[pile]
        guess = np.where(left > 0, same, rest)
        scores[r] = np.sqrt(np.mean((packets - guess) ** 2))
    spread = float(np.std(scores, ddof=1)) if len(scores) > 1 else 0.0
    return scores, float(scores.mean()), spread


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k, r = (int(x) for x in data[at:at + 3])
        at += 3
        booth = data[at:at + n].copy()
        packets = data[at + n:at + 2 * n].copy()
        at += 2 * n
        orders = data[at:at + r * n].reshape(r, n).copy()
        at += r * n
        scores, mean, spread = score_shuffles(booth, packets, orders, k)
        print(" ".join("%.6f" % s for s in scores))
        print("%.6f %.6f" % (mean, spread))


main()
