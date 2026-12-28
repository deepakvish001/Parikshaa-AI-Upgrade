import sys
import math

import numpy as np


def rate_from_open_days(counts):
    n = len(counts)
    mean = float(counts.sum()) / n
    if mean == 1:
        return 0.0, 0.0, 1.0
    lo, hi = 0.0, mean
    for _ in range(200):
        mid = (lo + hi) / 2
        if mid <= mean * -math.expm1(-mid):
            lo = mid
        else:
            hi = mid
    rate = mean
    for _ in range(50):
        rate = mean * -math.expm1(-rate)
    empty = math.exp(-rate)
    bend = mean / rate ** 2 - empty / math.expm1(-rate) ** 2
    return rate, 1 / math.sqrt(n * bend), empty


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        counts = np.array(data[at + 1:at + 1 + n], dtype=np.int64)
        at += 1 + n
        print("%.9f %.9f %.9f" % tuple(rate_from_open_days(counts)))


main()
