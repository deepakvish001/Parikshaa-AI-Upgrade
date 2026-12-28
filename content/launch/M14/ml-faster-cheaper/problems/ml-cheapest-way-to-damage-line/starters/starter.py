import sys
import numpy as np


def cheapest_search(cost):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        bill, first = cheapest_search(data[at + 1:at + 1 + n])
        at += 1 + n
        print("%d %d" % (bill, first))


main()
