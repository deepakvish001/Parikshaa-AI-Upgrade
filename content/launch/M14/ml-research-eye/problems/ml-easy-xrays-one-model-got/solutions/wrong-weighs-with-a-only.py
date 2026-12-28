import sys
import numpy as np


def fair_gap(model, cond, right):
    n = len(model)
    _, g = np.unique(cond, axis=0, return_inverse=True)
    g = g.reshape(-1)
    k = g.max() + 1
    read = np.bincount(2 * g + model, minlength=2 * k).reshape(k, 2)
    good = np.bincount(2 * g + model, weights=right, minlength=2 * k).reshape(k, 2)
    raw = good.sum(axis=0) / read.sum(axis=0)
    size = read.sum(axis=1)
    seen = read > 0
    rate = good / np.maximum(read, 1)
    both = seen.all(axis=1)
    inside = size[both].sum()
    fair = (read[both, 0] * (rate[both, 0] - rate[both, 1])).sum() / max(read[both, 0].sum(), 1)
    least = size @ rate / n
    room = size @ ~seen / n
    low = least[0] - least[1] - room[1]
    high = least[0] + room[0] - least[1]
    return raw[0] - raw[1], inside / n, fair, low, high


def main():
    data = np.array(sys.stdin.buffer.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, c = int(data[at]), int(data[at + 1])
        at += 2
        rows = data[at:at + n * (c + 2)].reshape(n, c + 2)
        at += n * (c + 2)
        ans = fair_gap(rows[:, 0].copy(), rows[:, 1:-1].copy(), rows[:, -1].copy())
        print(" ".join("%.8f" % (x + 0.0) for x in ans))


main()
