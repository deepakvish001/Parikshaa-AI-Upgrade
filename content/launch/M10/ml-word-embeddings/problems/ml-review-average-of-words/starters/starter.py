import sys
import numpy as np


def review_vectors(E, share, ids, mask, q, a):
    pass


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
