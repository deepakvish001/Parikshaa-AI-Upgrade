import sys

import numpy as np


def seat_columns(seats, w):
    table = np.rot90(seats.reshape(-1, w))
    return table, table.ravel()


def main():
    d = iter(sys.stdin.read().split())
    for _ in range(int(next(d))):
        n, w = int(next(d)), int(next(d))
        a = np.array([int(next(d)) for _ in range(n)], dtype=np.int64)
        before = a.copy()
        table, walk = seat_columns(a, w)
        if not np.array_equal(a, before):
            print("seats was changed")
        elif table.ndim != 2 or walk.ndim != 1:
            print("wrong number of dimensions")
        else:
            print(*table.shape)
            for row in table.tolist():
                print(*row)
            print(*walk.tolist())


main()
