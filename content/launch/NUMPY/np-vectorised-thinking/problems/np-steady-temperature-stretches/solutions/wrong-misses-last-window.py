import sys

import numpy as np
from numpy.lib.stride_tricks import sliding_window_view


def steady_stretches(temps, w, d):
    windows = sliding_window_view(temps, w)[:len(temps) - w]
    steady = windows.max(axis=1) - windows.min(axis=1) <= d
    where = np.flatnonzero(steady)
    first = int(where[0]) + 1 if where.size else -1
    return int(where.size), first


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, w, d = int(next(data)), int(next(data)), int(next(data))
        temps = np.array([int(next(data)) for _ in range(n)])
        print(*steady_stretches(temps, w, d))


main()
