import sys
import numpy as np


def market_labels(xy, reach, crowd):
    n = len(xy)
    x, y = xy[:, 0].astype(np.int64), xy[:, 1].astype(np.int64)
    close = np.empty((n, n), dtype=bool)
    for i in range(0, n, 500):
        dx = x[i:i + 500, None] - x
        dy = y[i:i + 500, None] - y
        close[i:i + 500] = dx * dx + dy * dy <= reach * reach
    busy = close.sum(axis=1) - 1 >= crowd
    labels = np.full(n, -1)
    total = 0
    for start in np.flatnonzero(busy):
        if labels[start] >= 0:
            continue
        wave = np.array([start])
        while wave.size:
            labels[wave] = total
            wave = np.flatnonzero(close[wave].any(axis=0) & busy & (labels < 0))
        total += 1
    for i in np.flatnonzero(~busy):
        near = np.flatnonzero(close[i] & busy)
        if near.size:
            gap = (x[near] - x[i]) ** 2 + (y[near] - y[i]) ** 2
            labels[i] = labels[near[np.argmin(gap)]]
    return total, labels


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, reach, crowd = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        xy = np.array(data[at:at + 2 * n], dtype=np.int64).reshape(n, 2)
        at += 2 * n
        total, labels = market_labels(xy, reach, crowd)
        print(total)
        print(" ".join(str(int(v)) for v in labels))


main()
