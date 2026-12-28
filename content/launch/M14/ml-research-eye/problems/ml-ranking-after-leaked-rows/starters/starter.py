import sys
import numpy as np

Z = 1.96


def clean_scores(right, leaked):
    none = np.zeros(len(right))
    return none, none, none, none


def leads(right, leaked):
    none = np.zeros((len(right), len(right)))
    return none, none


def recheck_table(right, leaked):
    low, high = leads(right, leaked)
    # TODO: the published order and the three counts
    none = np.zeros(len(right), dtype=np.int64)
    return np.arange(len(right)), none, none, none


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
