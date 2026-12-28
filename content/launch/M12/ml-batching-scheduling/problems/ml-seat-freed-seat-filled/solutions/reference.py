import sys
import heapq
import numpy as np


def two_ways(arrive, need, b):
    n = len(arrive)
    group_end = np.zeros(n, dtype=np.int64)
    first = 0
    free = 0
    while first < n:
        start = max(free, int(arrive[first]))
        stop = min(first + b, int(np.searchsorted(arrive, start, side="right")))
        group_end[first:stop] = start + need[first:stop]
        free = int(group_end[first:stop].max())
        first = stop

    slot_end = np.zeros(n, dtype=np.int64)
    slots = [0] * b
    for i, (come, size) in enumerate(zip(arrive.tolist(), need.tolist())):
        end = max(slots[0], come) + size
        heapq.heapreplace(slots, end)
        slot_end[i] = end

    tokens = int(need.sum())
    return group_end, tokens / (b * int(group_end.max())), slot_end, tokens / (b * int(slot_end.max()))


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
