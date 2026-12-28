import sys
import numpy as np


def fold(table, step):
    # adds up the rows whose numbers leave the same remainder
    rows, cols = table.shape
    full = np.zeros((-(-rows // step) * step, cols), dtype=np.int64)
    full[:rows] = table
    return full.reshape(-1, step, cols).sum(axis=0)


def remainders(lo, hi, step):
    # how many whole numbers from lo to hi leave each remainder
    r = np.arange(step)
    return (hi - r) // step - (lo - 1 - r) // step


def ink_report(w, H, W, sh, sw):
    kh, kw = w.shape
    low = high = spots = 0
    if (H - 1) * sh >= kh - 1 and (W - 1) * sw >= kw - 1:
        ink = fold(fold(w, sh).T, sw).T
        times = np.outer(remainders(kh - 1, (H - 1) * sh, sh), remainders(kw - 1, (W - 1) * sw, sw))
        there = times > 0
        low, high = ink[there].min(), ink[there].max()
        spots = times[there & (ink == high)].sum()
    even = 0
    total = int(w.sum())
    for a in range(1, kh + 1):
        by_row = fold(w, a).T
        for b in range(1, kw + 1):
            r = by_row.sum(axis=0)
            c = fold(w.T, b).sum(axis=1)
            even += bool((r == r[0]).all() and (c == c[0]).all())
    return low, high, spots, even


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        kh, kw, H, W, sh, sw = (int(v) for v in data[at:at + 6])
        at += 6
        w = data[at:at + kh * kw].reshape(kh, kw).copy()
        at += kh * kw
        low, high, spots, even = ink_report(w, H, W, sh, sw)
        print(int(low), int(high), int(spots), int(even))


main()
