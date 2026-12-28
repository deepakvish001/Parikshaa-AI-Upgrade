import sys
import heapq
import numpy as np


def two_ways(arrive, need, b):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, b = int(data[at]), int(data[at + 1])
        at += 2
        arrive = data[at:at + n].copy()
        need = data[at + n:at + 2 * n].copy()
        at += 2 * n
        group_end, group_use, slot_end, slot_use = two_ways(arrive, need, b)
        print(" ".join(map(str, group_end.tolist())))
        print(" ".join(map(str, slot_end.tolist())))
        print("%.6f %.6f" % (group_use, slot_use))


main()
