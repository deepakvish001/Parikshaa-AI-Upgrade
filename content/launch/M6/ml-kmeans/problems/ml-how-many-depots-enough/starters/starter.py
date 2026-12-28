import sys
import numpy as np


def pick_depots(ks, bills):
    pass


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
