import sys
import numpy as np


def three_ranges(batches, m, p, b, unseen):
    lows, highs = batches.min(axis=1), batches.max(axis=1)
    lo, hi = lows[0], highs[0]
    lo, hi = min(lo, 0.0), max(hi, 0.0)
    for low, high in zip(np.minimum(lows[1:], 0), np.maximum(highs[1:], 0)):
        lo = m * lo + (1 - m) * low
        hi = m * hi + (1 - m) * high
    cut = np.percentile(batches, [p, 100 - p])
    pairs = [(lows.min(), highs.max()), (lo, hi), (cut[0], cut[1])]
    out = np.zeros((3, 4))
    for i, (low, high) in enumerate(pairs):
        low, high = min(low, 0.0), max(high, 0.0)
        scale = (high - low) / (2 ** b - 1) if high > low else 1.0
        share = np.mean((unseen < low - 1e-9) | (unseen > high + 1e-9))
        out[i] = low, high, scale, share
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, n, u, b = (int(a) for a in data[at:at + 4])
        m, p = float(data[at + 4]), float(data[at + 5])
        at += 6
        batches = np.array(data[at:at + k * n], dtype=np.float64).reshape(k, n)
        at += k * n
        unseen = np.array(data[at:at + u], dtype=np.float64)
        at += u
        for row in three_ranges(batches, m, p, b, unseen):
            print("%.9f %.9f %.9f %.9f" % tuple(row + 0.0))


main()
