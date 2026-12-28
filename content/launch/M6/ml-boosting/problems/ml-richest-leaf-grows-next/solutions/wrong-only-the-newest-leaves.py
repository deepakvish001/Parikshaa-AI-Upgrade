import sys
import numpy as np


def best_cut(X, y, rows, low):
    """(gain, feature, threshold) of the best cut of these rows, or (0.0, -1, 0.0)."""
    n = len(rows)
    if n < 2 * low:
        return 0.0, -1, 0.0
    order = np.argsort(X[rows], axis=0, kind="stable")
    x = np.take_along_axis(X[rows], order, axis=0)
    total = y[rows].sum()
    left = np.cumsum(y[rows][order], axis=0)[:-1]
    k = np.arange(1, n)[:, None]
    gain = (left * n - total * k).astype(np.float64) ** 2 / (n * k * (n - k))
    ok = (x[1:] > x[:-1]) & (k >= low) & (n - k >= low)
    gain = np.where(ok, gain, 0.0)
    top = gain.max()
    if top <= 1e-9:
        return 0.0, -1, 0.0
    j, i = divmod(int(np.argmax(gain.T.ravel() >= top - 1e-9)), n - 1)
    return float(gain[i, j]), j, float((x[i, j] + x[i + 1, j]) / 2)


def grow(X, y, budget, low, style):
    place = np.zeros(len(y), dtype=np.int64)
    rows = np.arange(len(y))
    waiting = {0: (rows, best_cut(X, y, rows, low))}
    opened = []
    while len(opened) + 1 < budget:
        can = [k for k, (_, cut) in waiting.items() if cut[1] >= 0]
        if not can:
            break
        if style == "level":
            pick = min(can)
        else:
            can = [k for k in can if k >= 2 * len(opened) - 1] or can
            top = max(waiting[k][1][0] for k in can)
            pick = min(k for k in can if waiting[k][1][0] >= top - 1e-9)
        rows, (_, feature, threshold) = waiting.pop(pick)
        goes_left = X[rows, feature] <= threshold
        free = 2 * len(opened) + 1
        for number, part in ((free, rows[goes_left]), (free + 1, rows[~goes_left])):
            waiting[number] = (part, best_cut(X, y, part, low))
            place[part] = number
        opened.append(pick)
    return opened, place


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, budget, low = (int(x) for x in data[at:at + 4])
        at += 4
        y = np.array(data[at:at + n], dtype=np.int64)
        at += n
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        for style in ("richest", "level"):
            opened, place = grow(X, y, budget, low, style)
            size = np.maximum(np.bincount(place), 1)
            mean = np.bincount(place, weights=y) / size
            print(" ".join(map(str, [len(opened)] + list(opened))))
            print("%.6f" % ((y - mean[place]) ** 2).sum())
            print(" ".join(map(str, place)))


main()
