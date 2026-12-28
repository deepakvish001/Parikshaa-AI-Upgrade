import sys
import numpy as np

Z = 1.96


def clean_scores(right, leaked):
    clean = 1 - leaked
    k = clean.sum(axis=1)
    p = (right * clean).sum(axis=1) / k
    mid = p + Z * Z / (2 * k)
    half = Z * np.sqrt(p * (1 - p) / k + Z * Z / (4.0 * k * k))
    scale = 1 + Z * Z / k
    return right.mean(axis=1), p, (mid - half) / scale, (mid + half) / scale


def leads(right, leaked):
    clean = (1 - leaked).astype(np.float64)
    good = right * clean
    size = clean @ clean.T + 2
    only = good @ (clean - good).T
    other = only.T
    d = (only - other) / size
    both = good @ good.T
    p, q = (both + only + 1) / size, (both + other + 1) / size
    half = Z * np.sqrt((p * (1 - p) + q * (1 - q)) / size)
    return d - half, d + half


def recheck_table(right, leaked):
    low, high = leads(right, leaked)
    order = np.argsort(-right.sum(axis=1), kind="stable")
    low, high = low[np.ix_(order, order)], high[np.ix_(order, order)]
    holds = np.triu(low > 0, 1).sum(axis=1)
    turned = np.triu(high < 0, 1).sum(axis=1)
    below = np.arange(len(order))[::-1]
    return order, holds, turned, below - holds - turned


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        cell = np.frombuffer("".join(data[at + 2:at + 2 + m]).encode(), dtype=np.uint8).reshape(m, n).astype(np.int64) - 48
        at += 2 + m
        right, leaked = cell % 2, cell // 2
        order, holds, turned, unclear = recheck_table(right, leaked)
        reported, clean, low, high = clean_scores(right, leaked)
        lead_low, lead_high = leads(right, leaked)
        for i, j in enumerate(order):
            ends = (lead_low[j, order[i + 1]], lead_high[j, order[i + 1]]) if i + 1 < m else (0, 0)
            print("%d %.6f %.6f %.6f %.6f %.6f %.6f %d %d %d" % (j, reported[j], clean[j], low[j], high[j], ends[0], ends[1], holds[i], turned[i], unclear[i]))


main()
