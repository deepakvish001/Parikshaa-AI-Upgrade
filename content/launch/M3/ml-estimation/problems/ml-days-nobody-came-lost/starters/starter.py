import sys
import math

import numpy as np


def rate_from_open_days(counts):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        counts = np.array(data[at + 1:at + 1 + n], dtype=np.int64)
        at += 1 + n
        print("%.9f %.9f %.9f" % tuple(rate_from_open_days(counts)))


main()
