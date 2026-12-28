import sys
import numpy as np


def never_falling_map(points, fraud, weight, queries):
    values, where = np.unique(points, return_inverse=True)
    bad = np.bincount(where, weights=weight * fraud).astype(np.int64).tolist()
    total = np.bincount(where, weights=weight).astype(np.int64).tolist()
    size = [1] * len(bad)
    joined = True
    while joined:
        joined = False
        for i in range(1, len(bad)):
            if bad[i - 1] * total[i] >= bad[i] * total[i - 1]:
                bad[i - 1] += bad.pop(i)
                total[i - 1] += total.pop(i)
                size[i - 1] += size.pop(i)
                joined = True
                break
    g = np.repeat(np.array(bad) / np.array(total), size)
    score = np.sum(weight * (g[where] - fraud) ** 2) / np.sum(weight)
    spot = np.maximum(np.searchsorted(values, queries, side="right") - 1, 0)
    return score, len(bad), g[spot]


def main():
    data = np.array(sys.stdin.buffer.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        parts = []
        for size in (n, n, n, m):
            parts.append(data[at:at + size].copy())
            at += size
        score, count, answers = never_falling_map(*parts)
        print("%.6f %d" % (score, count))
        print(" ".join("%.6f" % v for v in answers))


main()
