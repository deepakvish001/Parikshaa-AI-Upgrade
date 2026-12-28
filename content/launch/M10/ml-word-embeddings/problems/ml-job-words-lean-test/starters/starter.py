import sys
import numpy as np
from itertools import chain, combinations


def lean_test(first, second, left, right):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, a, b, d = [int(x) for x in data[at:at + 4]]
        at += 4
        parts = []
        for rows in (n, n, a, b):
            parts.append(np.array(data[at:at + rows * d], dtype=np.float64).reshape(rows, d))
            at += rows * d
        gap, effect, chance = lean_test(*parts)
        print("%.6f %.6f %.6f" % (gap, effect, chance))


main()
