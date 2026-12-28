import sys
import numpy as np


def shared_day(births, sizes):
    return np.zeros(len(sizes))


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        d, q = int(data[at]), int(data[at + 1])
        at += 2
        births = data[at:at + d].copy()
        at += d
        sizes = data[at:at + q].copy()
        at += q
        print(" ".join("%.9f" % x for x in shared_day(births, sizes)))


main()
