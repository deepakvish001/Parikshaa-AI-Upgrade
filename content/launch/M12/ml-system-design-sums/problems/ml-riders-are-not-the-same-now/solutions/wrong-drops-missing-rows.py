import sys
import numpy as np


def moved_most(old, new, b):
    shifts = np.zeros(old.shape[1])
    for j in range(old.shape[1]):
        before, after = old[:, j], new[:, j]
        before, after = before[~np.isnan(before)], after[~np.isnan(after)]
        known = np.sort(before[~np.isnan(before)])
        edges = np.unique(known[np.arange(1, b) * len(known) // b]) if len(known) else known
        bins = len(edges) + 2

        def shares(values):
            place = np.where(np.isnan(values), bins - 1, np.searchsorted(edges, values, side="right"))
            return (np.bincount(place, minlength=bins) + 0.5) / (len(values) + 0.5 * bins)

        p, q = shares(before), shares(after)
        shifts[j] = np.sum((q - p) * np.log(q / p))
    return shifts, int(np.flatnonzero(shifts >= shifts.max() - 1e-9)[0])


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, f, b = (int(v) for v in data[at:at + 4])
        at += 4
        cells = np.array(data[at:at + (n + m) * f], dtype=np.float64).reshape(n + m, f)
        at += (n + m) * f
        shifts, most = moved_most(cells[:n], cells[n:], b)
        print(" ".join("%.6f" % s for s in shifts))
        print(most)


main()
