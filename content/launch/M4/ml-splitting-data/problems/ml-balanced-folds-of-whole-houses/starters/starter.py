import sys
import heapq
import numpy as np


def deal_houses(house, late, k):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        house = data[at:at + n].copy()
        late = data[at + n:at + 2 * n].copy()
        at += 2 * n
        for row in deal_houses(house, late, k):
            print(" ".join(str(int(x)) for x in row))


main()
