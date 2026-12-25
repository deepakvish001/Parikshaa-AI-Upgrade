import sys

import numpy as np


def cups_needed(A, B):
    # TODO: your code here
    return B


def main():
    # read the input, call cups_needed, print
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, k = int(next(data)), int(next(data))
        A = np.array([int(next(data)) for _ in range(n * n)]).reshape(n, n)
        B = np.array([int(next(data)) for _ in range(k * n)]).reshape(k, n)
        for row in cups_needed(A, B):
            print(" ".join("%.8f" % (round(float(v), 8) + 0.0) for v in row))


main()
