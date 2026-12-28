import sys
import numpy as np


def how_mixed(counts, amounts):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, m = int(data[at]), int(data[at + 1])
        at += 2
        counts = np.array(data[at:at + k], dtype=np.int64)
        at += k
        amounts = np.array(data[at:at + m], dtype=np.float64)
        at += m
        e, g, v = how_mixed(counts, amounts)
        print("%.6f %.6f %.6f" % (e, g, v))


main()
