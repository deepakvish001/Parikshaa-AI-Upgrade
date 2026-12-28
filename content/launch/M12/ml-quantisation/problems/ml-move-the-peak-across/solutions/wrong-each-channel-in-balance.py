import sys
import numpy as np


def move_peaks(a, w, E):
    k = np.clip(np.rint(np.log2(a / w) / 2), -E, E)
    P, Q = (a / 2.0 ** k).max(), (w * 2.0 ** k).max()
    return P * Q, P, int(np.abs(k).sum())
    ks = np.arange(-E, E + 1)
    powers = 2.0 ** ks
    lines = (a[:, None] / powers).ravel()
    raised = (w[:, None] * powers * 2).ravel()
    order = np.argsort(-lines, kind="stable")
    lines = lines[order]
    start = w.max() * 2.0 ** -E
    peak = np.concatenate(([start], np.maximum(start, np.maximum.accumulate(raised[order])[:-1])))
    first = np.concatenate(([True], lines[1:] != lines[:-1]))
    allowed = first & (lines >= a.max() * 2.0 ** -E)
    lines, peak = lines[allowed], peak[allowed]
    product = lines * peak
    at = len(product) - 1 - int(np.argmin(product[::-1]))
    P, Q = lines[at], peak[at]
    low = np.argmax(a[:, None] / powers <= P, axis=1) - E
    high = E - np.argmax((w[:, None] * powers <= Q)[:, ::-1], axis=1)
    total = int(np.abs(np.clip(0, low, high)).sum())
    return product[at], P, total


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, E = int(data[at]), int(data[at + 1])
        at += 2
        a = data[at:at + n].copy()
        w = data[at + n:at + 2 * n].copy()
        at += 2 * n
        print("%.9f %.9f %d" % tuple(move_peaks(a, w, E)))


main()
