import sys
import numpy as np


class CachedHead:
    def __init__(self, Wq, Wk, Wv):
        pass

    def feed(self, X):
        return np.zeros((len(X), 1))


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []

    def table(rows, cols):
        nonlocal at
        got = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return got

    for _ in range(int(data[0])):
        n, d, k, m, c = (int(x) for x in data[at:at + 5])
        at += 5
        sizes = [int(x) for x in data[at:at + c]]
        at += c
        Wq, Wk, Wv = table(d, k), table(d, k), table(d, m)
        X = table(n, d)
        head = CachedHead(Wq, Wk, Wv)
        start = 0
        for size in sizes:
            rows = head.feed(X[start:start + size].copy())
            start += size
            for row in rows.tolist():
                out.append(" ".join("%.6f" % v for v in row))
    print("\n".join(out))


main()
