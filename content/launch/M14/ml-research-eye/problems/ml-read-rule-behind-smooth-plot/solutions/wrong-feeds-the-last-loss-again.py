import sys
import numpy as np


def curves(y, rows, w):
    """The three curves of every factor in w at the given rows (counted from 1): shape (3, rows, factors)."""
    s = np.zeros(len(w))
    new = 1 - w
    y = y.copy()
    for k in range(1, len(y)):
        if y[k] != y[k]:
            y[k] = y[k - 1]
    good = ~np.isnan(y)
    count = np.cumsum(good)
    want = {int(k): i for i, k in enumerate(rows)}
    kept = np.empty((len(rows), len(w)))
    for k in range(1, int(max(rows)) + 1):
        if good[k - 1]:
            s *= w
            s += new * y[k - 1]
        if k in want:
            kept[want[k]] = s
    fade = w[None, :] ** count[np.asarray(rows) - 1][:, None]
    return np.stack([kept, kept / (1 - fade), kept + fade * y[0]])


def start_gaps(y, steps, points):
    w = np.arange(100, 1000) / 1000
    gap = np.abs(curves(y, steps, w) - points[None, :, None]).max(axis=1)
    return gap.min(axis=1), w[gap.argmin(axis=1)]


def read_plot(y, steps, points, asked):
    gaps, factors = start_gaps(y, steps, points)
    start = int(np.argmin(gaps))
    w = factors[start]
    return gaps, start, w, curves(y, asked, np.array([w]))[start, :, 0]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, r, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        steps = np.array(data[at:at + r], dtype=np.int64)
        at += r
        points = np.array(data[at:at + r], dtype=np.float64)
        at += r
        asked = np.array(data[at:at + q], dtype=np.int64)
        at += q
        gaps, start, w, values = read_plot(y, steps, points, asked)
        print(" ".join("%.6f" % g for g in gaps))
        print("%d %.3f" % (start, w))
        print(" ".join("%.6f" % v for v in values))


main()
