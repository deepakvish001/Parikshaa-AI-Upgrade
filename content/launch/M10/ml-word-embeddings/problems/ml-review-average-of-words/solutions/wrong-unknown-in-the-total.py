import sys
import numpy as np


def review_vectors(E, share, ids, mask, q, a):
    counts = (mask == 1) & (ids >= 0)
    safe = np.where(counts, ids, 0)
    g = np.where(counts, a / (a + share[safe]), 0.0)
    total = g.sum(axis=1) + ((mask == 1) & (ids < 0)).sum(axis=1)
    v = np.einsum("nl,nld->nd", g, E[safe])
    v = v / np.where(total > 0, total, 1.0)[:, None]
    lengths = np.linalg.norm(v, axis=1)
    lq = np.linalg.norm(q)
    ok = (lengths >= 1e-9) & (lq >= 1e-9)
    close = np.where(ok, (v @ q) / np.where(ok, lengths * lq, 1.0), 0.0)
    return close, v


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(rows, cols, kind):
        nonlocal at
        block = np.array(data[at:at + rows * cols], dtype=kind).reshape(rows, cols)
        at += rows * cols
        return block

    for _ in range(int(data[0])):
        V, d, n, L = [int(x) for x in data[at:at + 4]]
        a = float(data[at + 4])
        at += 5
        E = take(V, d, np.float64)
        share = take(1, V, np.float64)[0]
        q = take(1, d, np.float64)[0]
        ids = take(n, L, np.int64)
        mask = take(n, L, np.int64)
        close, vectors = review_vectors(E, share, ids, mask, q, a)
        for c, v in zip(close, vectors):
            print(" ".join("%.6f" % x for x in [c] + v.tolist()))


main()
