import sys
import numpy as np


def message_likeness(texts, k):
    column = {}
    rows, cols = [], []
    for i, s in enumerate(texts):
        for a in range(len(s) - k + 1):
            rows.append(i)
            cols.append(column.setdefault(s[a:a + k], len(column)))
    counts = np.zeros((len(texts), max(1, len(column))))
    np.add.at(counts, (rows, cols), 1.0)
    raw = counts @ counts.T
    size = np.sqrt(np.diag(raw))
    size = np.where(size > 0, size, 1.0)
    table = raw / (size[:, None] * size[None, :])
    np.fill_diagonal(table, 1.0)
    return table


def main():
    lines = [x.rstrip("\r") for x in sys.stdin.read().split("\n")]
    at = 1
    for _ in range(int(lines[0])):
        n, k = map(int, lines[at].split())
        table = np.asarray(message_likeness(lines[at + 1:at + 1 + n], k))
        for row in table.tolist():
            print(" ".join("%.6f" % x for x in row))
        at += 1 + n


main()
