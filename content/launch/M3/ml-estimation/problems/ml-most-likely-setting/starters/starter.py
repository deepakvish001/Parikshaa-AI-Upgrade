import sys
import math

import numpy as np


def best_setting(kind, x):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        kind, n = data[at], int(data[at + 1])
        at += 2
        x = np.array(data[at:at + n], dtype=np.float64)
        at += n
        print(" ".join("%.8f" % v for v in best_setting(kind, x)))


main()
