import sys
import numpy as np


def power_table(load, lags, window):
    first = max(max(lags), window)
    days = np.arange(first, len(load))
    total = np.concatenate(([0.0], np.cumsum(load, dtype=np.float64)))
    mean = (total[days - 1] - total[np.maximum(days - 1 - window, 0)]) / window
    table = np.empty((len(days), len(lags) + 1))
    for c, g in enumerate(lags):
        table[:, c] = load[days - g]
    table[:, -1] = mean
    return table, load[days]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, window = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        lags = [int(x) for x in data[at:at + k]]
        at += k
        words = data[at:at + n]
        at += n
        whole = not any("." in x for x in words)
        load = np.array(words, dtype=np.float64)
        if whole:
            load = load.astype(np.int64)
        table, target = power_table(load, lags, window)
        print(len(table))
        for row, y in zip(np.asarray(table).tolist(), np.asarray(target).tolist()):
            print(" ".join("%.6f" % v for v in row + [y]))


main()
