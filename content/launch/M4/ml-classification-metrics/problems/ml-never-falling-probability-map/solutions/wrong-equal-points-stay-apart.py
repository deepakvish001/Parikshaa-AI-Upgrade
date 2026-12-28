import sys
import numpy as np


def never_falling_map(points, fraud, weight, queries):
    order = np.argsort(points, kind="stable")
    values = points[order]
    where = np.empty(len(points), dtype=np.int64)
    where[order] = np.arange(len(points))
    bad = np.bincount(where, weights=weight * fraud).astype(np.int64).tolist()
    total = np.bincount(where, weights=weight).astype(np.int64).tolist()
    blocks = []
    for b, w in zip(bad, total):
        size = 1
        while blocks and blocks[-1][0] * w >= b * blocks[-1][1]:
            b0, w0, s0 = blocks.pop()
            b, w, size = b + b0, w + w0, size + s0
        blocks.append((b, w, size))
    b, w, size = map(np.array, zip(*blocks))
    g = np.repeat(b / w, size)
    score = np.sum(weight * (g[where] - fraud) ** 2) / np.sum(weight)
    spot = np.maximum(np.searchsorted(values, queries, side="right") - 1, 0)
    return score, len(blocks), g[spot]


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
