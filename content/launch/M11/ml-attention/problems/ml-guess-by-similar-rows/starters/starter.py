import sys
import numpy as np


def guess(rows, labels, classes, new_rows):
    pass


def main():
    data = sys.stdin.read().split()
    n, d, classes, m = (int(x) for x in data[:4])
    old = np.array(data[4:4 + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
    new = np.array(data[4 + n * (d + 1):4 + n * (d + 1) + m * d], dtype=np.float64).reshape(m, d)
    out = guess(old[:, :d].copy(), old[:, d].astype(np.int64), classes, new)
    print(*[int(x) for x in (out if out is not None else [])])


main()
