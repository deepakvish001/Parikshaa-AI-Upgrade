import sys
import heapq
import numpy as np


def deal_houses(house, late, k):
    names, g = np.unique(house, return_inverse=True)
    rows = np.bincount(g)
    bad = np.bincount(g, weights=late).astype(np.int64)
    line = np.lexsort((names, -bad, -rows))
    pile = np.zeros(len(names), dtype=np.int64)
    heap = [(0, 0, j) for j in range(k)]
    for h, r, b in zip(line.tolist(), rows[line].tolist(), bad[line].tolist()):
        pr, pb, j = heap[0]
        pile[h] = j
        heapq.heapreplace(heap, (pr + 1, pb + b, j))
    where = pile[g]
    late_rows = np.bincount(where, weights=late, minlength=k).astype(np.int64)
    return where, np.bincount(where, minlength=k), late_rows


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
