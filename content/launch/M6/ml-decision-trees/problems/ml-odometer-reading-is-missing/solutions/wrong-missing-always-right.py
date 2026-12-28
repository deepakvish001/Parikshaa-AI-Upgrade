import sys
import numpy as np


def cut_with_gaps(km, engine, least):
    n, ill = len(km), int(engine.sum())
    lost = np.isnan(km)
    order = np.argsort(km[~lost], kind="stable")
    x, e = km[~lost][order], engine[~lost][order]
    ends = np.flatnonzero(x[1:] != x[:-1])
    if len(ends) == 0:
        return None
    rows = ends + 1
    bad = np.cumsum(e)[ends]
    gone, gone_bad = int(lost.sum()), int(engine[lost].sum())
    nl = np.stack([rows + gone, rows], axis=1).astype(np.float64)
    bl = np.stack([bad + gone_bad, bad], axis=1).astype(np.float64)
    nr, br = n - nl, ill - bl
    allowed = (nl >= least) & (nr >= least) & (np.array([False, True]) | (gone == 0))
    if not allowed.any():
        return None
    p = ill / n
    left = 2 * bl * (nl - bl) / nl
    right = 2 * br * (nr - br) / np.maximum(nr, 1)
    fall = np.where(allowed, 2 * p * (1 - p) - (left + right) / n, -1.0)
    top = fall.max()
    if top < 1e-9:
        return None
    first = int(np.argmax(fall.ravel() > top - 1e-9))
    i, s = divmod(first, 2)
    side = "LR"[s]
    if gone == 0:
        side = "L" if nl[i, s] >= nr[i, s] else "R"
    return (x[ends[i]] + x[ends[i] + 1]) / 2, side, fall[i, s]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, least = int(data[at]), int(data[at + 1])
        at += 2
        km = np.array(data[at:at + n], dtype=np.float64)
        at += n
        engine = np.array(data[at:at + n], dtype=np.int64)
        at += n
        got = cut_with_gaps(km, engine, least)
        print("none" if got is None else "%.6f %s %.6f" % got)


main()
