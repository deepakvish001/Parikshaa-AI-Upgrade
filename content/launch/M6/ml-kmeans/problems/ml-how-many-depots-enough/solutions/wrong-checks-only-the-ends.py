import sys
import numpy as np


def pick_depots(ks, bills):
    rises = np.flatnonzero(np.diff(bills) > 0)
    if len(rises) and bills[-1] > bills[0]:
        return 0, 0.0, ks[rises[0] + 1]
    if bills[0] == bills[-1]:
        return ks[0], 0.0, 0
    x = (ks - ks[0]) / (ks[-1] - ks[0])
    y = (bills - bills[-1]) / (bills[0] - bills[-1])
    gap = (1 - x - y) / np.sqrt(2)
    best = np.flatnonzero(gap >= gap.max() - 1e-9)[0]
    return ks[best], gap[best], 0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        m = int(data[at])
        ks = data[at + 1:at + 1 + m]
        bills = data[at + 1 + m:at + 1 + 2 * m]
        at += 1 + 2 * m
        k, gap, fault = pick_depots(ks, bills)
        print("%d %.6f %d" % (k, abs(gap), fault))


main()
