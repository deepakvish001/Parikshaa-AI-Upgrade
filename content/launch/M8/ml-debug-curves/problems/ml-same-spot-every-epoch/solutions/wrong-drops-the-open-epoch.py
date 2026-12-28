import sys
import numpy as np


def steady_spot(loss, n, b, w):
    T = len(loss)
    m = -(-n // b)
    ahead = np.concatenate(([0.0], np.cumsum(loss)))
    steps = np.arange(T)
    low = np.maximum(steps - w, 0)
    high = np.minimum(steps + w + 1, T)
    trend = (ahead[high] - ahead[low]) / (high - low)
    table = np.full(-(-T // m) * m, np.nan)
    table[:T] = loss - trend
    table = table.reshape(-1, m)
    score = np.median(table[:T // m], axis=0)
    slot = int(np.flatnonzero(score >= score.max() - 1e-9)[0])
    return slot, slot * b, min(n, (slot + 1) * b) - 1, score[slot]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, n, b, w = [int(x) for x in data[at:at + 4]]
        at += 4
        loss = np.array(data[at:at + T], dtype=np.float64)
        at += T
        slot, first, last, score = steady_spot(loss, n, b, w)
        print("%d %d %d %.8f" % (slot, first, last, score))


main()
