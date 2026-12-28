import sys
import numpy as np


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        _, _, k, per, q = map(int, rows[at].split())
        at += 1
        named = [row.split() for row in rows[at:at + k * per]]
        at += k * per
        labels = np.array([int(row[0]) for row in named])
        a, b = np.zeros((len(named), 200)), np.zeros((q, 200))
        for i, row in enumerate(named):
            a[i, :len(row) - 1] = np.array(row[1:], dtype=np.float64)
        for i, row in enumerate(rows[at:at + q]):
            b[i, :len(row.split())] = np.array(row.split(), dtype=np.float64)
        at += q
        print(*labels[((b[:, None] - a[None]) ** 2).sum(axis=2).argmin(axis=1)])


main()
