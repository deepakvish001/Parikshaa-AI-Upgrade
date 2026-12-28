import sys
import numpy as np


def lucky_gap(a, b):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        na, nb = int(data[at]), int(data[at + 1])
        at += 2
        a, b = data[at:at + na], data[at + na:at + na + nb]
        at += na + nb
        hits, share = lucky_gap(a, b)
        print("%d %.6f" % (hits, share))


main()
