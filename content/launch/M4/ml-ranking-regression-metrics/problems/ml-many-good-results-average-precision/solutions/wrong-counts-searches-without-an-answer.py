import sys
import numpy as np


def mean_ap(rel, lengths, totals, k):
    q = len(lengths)
    starts = np.cumsum(lengths) - lengths
    owner = np.repeat(np.arange(q), lengths)
    place = np.arange(len(rel)) - starts[owner] + 1
    before = np.concatenate(([0], np.cumsum(rel)))
    so_far = before[1:] - before[starts][owner]
    use = (rel == 1) & (place <= k)
    gained = np.bincount(owner[use], weights=so_far[use] / place[use], minlength=q)
    counted = totals >= 0
    totals = np.maximum(totals, 1)
    used = int(counted.sum())
    if used == 0:
        return 0.0, 0
    best = np.minimum(k, totals[counted])
    return float((gained[counted] / best).sum() / used), used


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        q, k = int(data[at]), int(data[at + 1])
        at += 2
        lengths = data[at:at + q].copy()
        at += q
        totals = data[at:at + q].copy()
        at += q
        size = int(lengths.sum())
        rel = data[at:at + size].copy()
        at += size
        mean, used = mean_ap(rel, lengths, totals, k)
        print("%.6f %d" % (mean, used))


main()
