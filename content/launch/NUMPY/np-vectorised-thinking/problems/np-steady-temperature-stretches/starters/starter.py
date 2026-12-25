import sys

import numpy as np
from numpy.lib.stride_tricks import sliding_window_view


def steady_stretches(temps, w, d):
    # TODO: your code here
    return 0, -1


def main():
    # read the input, call steady_stretches, print
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, w, d = int(next(data)), int(next(data)), int(next(data))
        temps = np.array([int(next(data)) for _ in range(n)])
        print(*steady_stretches(temps, w, d))


main()
