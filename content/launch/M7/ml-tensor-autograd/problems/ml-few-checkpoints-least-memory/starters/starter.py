import sys
import numpy as np
from heapq import heappush, heappop


def least_shelf(sizes):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        sizes = np.array(data[at + 1:at + 1 + n], dtype=np.int64)
        at += n + 1
        peak, again, kept = least_shelf(sizes)
        print(int(peak), int(again))
        print(" ".join(str(int(k)) for k in kept))


main()
