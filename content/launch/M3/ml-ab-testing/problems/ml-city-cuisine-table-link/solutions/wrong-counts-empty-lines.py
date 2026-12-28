import sys
import numpy as np


def link_in_table(table):
    rows = np.flatnonzero(table.sum(axis=1) > 0)
    cols = np.flatnonzero(table.sum(axis=0) > 0)
    if len(rows) == 1 or len(cols) == 1:
        return 0.0, 0, -1, -1, 0.0
    seen = table[np.ix_(rows, cols)].astype(np.float64)
    total = seen.sum()
    a = seen.sum(axis=1, keepdims=True)
    b = seen.sum(axis=0, keepdims=True)
    expected = a * b / total
    gap = seen - expected
    score = (gap ** 2 / expected).sum()
    d = gap / np.sqrt(expected * (1 - a / total) * (1 - b / total))
    size = np.abs(d).ravel()
    first = int(np.flatnonzero(size >= size.max() - 1e-9)[0])
    i, j = divmod(first, len(cols))
    return score, (table.shape[0] - 1) * (table.shape[1] - 1), rows[i], cols[j], d[i, j]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        r, c = int(data[at]), int(data[at + 1])
        at += 2
        table = data[at:at + r * c].reshape(r, c)
        at += r * c
        print("%.9f %d %d %d %.9f" % tuple(link_in_table(table)))


main()
