import sys
import numpy as np


def even(x):
    x = np.sort(np.interp(np.linspace(0, 1, 50), np.linspace(0, 1, len(x)), x))
    return (x - x.mean()) / (x.std() + 1e-9)


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        _, _, k, per, q = map(int, rows[at].split())
        at += 1
        named = [row.split() for row in rows[at:at + k * per]]
        at += k * per
        labels = np.array([int(row[0]) for row in named])
        a = np.array([even(np.array(row[1:], dtype=np.float64)) for row in named])
        b = np.array([even(np.array(row.split(), dtype=np.float64)) for row in rows[at:at + q]])
        at += q
        print(*labels[((b[:, None] - a[None]) ** 2).sum(axis=2).argmin(axis=1)])


main()
