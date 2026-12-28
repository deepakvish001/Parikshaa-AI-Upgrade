import sys
import numpy as np


def first_pull(x, y):
    slopes = np.diff(y) / np.diff(x)
    drops = slopes[:-1] - slopes[1:]
    where = np.flatnonzero(drops > 1e-9)
    if where.size == 0:
        return -1, 0.0
    k = int(np.argmax(drops))
    return k + 1, drops[k]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        x = np.array(data[at + 1:at + 1 + n], dtype=np.float64)
        y = np.array(data[at + 1 + n:at + 1 + 2 * n], dtype=np.float64)
        at += 1 + 2 * n
        i, drop = first_pull(x, y)
        print("%d %.9f" % (i, drop))


main()
