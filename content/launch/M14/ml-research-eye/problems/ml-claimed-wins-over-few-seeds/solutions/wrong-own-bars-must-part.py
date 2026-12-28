import sys
import numpy as np


def check_wins(score, ran, df, tval, claims):
    def summary(x, use):
        n = use.sum(axis=1)
        safe = np.maximum(n, 1)
        mean = np.where(use, x, 0).sum(axis=1) / safe
        off = np.where(use, x - mean[:, None], 0.0)
        sd = np.sqrt((off ** 2).sum(axis=1) / np.maximum(n - 1, 1))
        at = np.searchsorted(df, np.maximum(n - 1, 1), side="right") - 1
        half = tval[at] * sd / np.sqrt(safe)
        few = n < 2
        return n, mean, np.where(few, -1.0, sd), np.where(few, -1.0, half)

    _, mean, sd, half = summary(score, ran)
    methods = np.stack([mean, sd, half], axis=1)
    a, b = claims[:, 0], claims[:, 1]
    n, gap, _, width = summary(score[a] - score[b], ran[a] & ran[b])
    known = width >= 0
    lo, hi = mean - half, mean + half
    known = known & (half[a] >= 0) & (half[b] >= 0)
    verdict = (known & (lo[a] > hi[b])).astype(int) - (known & (hi[a] < lo[b]))
    return methods, np.stack([n, gap, width, verdict], axis=1)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, s, r, c = (int(v) for v in data[at:at + 4])
        at += 4
        df = np.array(data[at:at + r], dtype=np.int64)
        tval = np.array(data[at + r:at + 2 * r], dtype=np.float64)
        at += 2 * r
        words = data[at:at + m * s]
        at += m * s
        ran = np.array([w != "x" for w in words]).reshape(m, s)
        score = np.array([0 if w == "x" else int(w) for w in words], dtype=np.int64).reshape(m, s)
        claims = np.array(data[at:at + 2 * c], dtype=np.int64).reshape(c, 2)
        at += 2 * c
        methods, wins = check_wins(score, ran, df, tval, claims)
        for row in methods:
            print("%.6f %.6f %.6f" % tuple(row))
        for row in wins:
            print("%d %.6f %.6f %d" % tuple(row))


main()
