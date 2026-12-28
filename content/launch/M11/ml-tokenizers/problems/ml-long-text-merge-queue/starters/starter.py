import sys
import heapq
import numpy as np


def merge_roll(ids, left, right, base):
    # reading the whole row again for every rule is right but far too slow
    pass


def main():
    data = np.array(sys.stdin.buffer.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, m, base = (int(v) for v in data[at:at + 3])
        at += 3
        ids = data[at:at + n].copy()
        at += n
        table = data[at:at + 2 * m].reshape(m, 2)
        at += 2 * m
        row = merge_roll(ids, table[:, 0].copy(), table[:, 1].copy(), base)
        print(len(row))
        print(" ".join(map(str, row.tolist())))


main()
