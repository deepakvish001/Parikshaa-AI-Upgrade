import sys

import numpy as np


def preset_report(M):
    # TODO: your code here
    return 0, 0


def main():
    # read the input, call preset_report, print
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n = int(next(data))
        M = np.array([int(next(data)) for _ in range(n * n)]).reshape(n, n)
        print(*preset_report(M))


main()
