import sys

import numpy as np


def drop_paise(x):
    whole = np.floor(x).astype(np.int64)
    return whole, int(whole.sum())


def main():
    d = iter(sys.stdin.read().split())
    for _ in range(int(next(d))):
        n = int(next(d))
        x = np.array([float(next(d)) for _ in range(n)], dtype=np.float64)
        before = x.copy()
        whole, total = drop_paise(x)
        if not np.array_equal(x, before):
            print("x was changed")
        elif whole.dtype != np.int64:
            print("whole is not int64")
        else:
            print(*whole.tolist())
            print(int(total))


main()
