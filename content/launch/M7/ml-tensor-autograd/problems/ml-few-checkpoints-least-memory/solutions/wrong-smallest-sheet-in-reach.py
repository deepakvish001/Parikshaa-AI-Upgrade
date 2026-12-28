import sys
import numpy as np
from heapq import heappush, heappop


def plan(sizes, before, room):
    """The kept sheets of a choice that needs at most `room` places, or None."""
    n = len(sizes)
    if sizes[0] > room:
        return None
    kept, load = [0], sizes[0]
    while True:
        i = kept[-1]
        j, stop, pick = i + 1, 0, None
        while j < n and load + stop <= room:
            if pick is None or sizes[j] <= sizes[pick]:
                pick = j
            stop += sizes[j]
            j += 1
        if j == n and load + stop <= room:
            return kept
        if pick is None or load + sizes[pick] > room:
            return None
        kept.append(pick)
        load += sizes[pick]
    parent = [0] * n
    heap = [(sizes[0], 0)]
    for j in range(1, n + 1):
        # between i and j lie before[j] - before[i + 1] places
        free = room - before[j]
        while heap and heap[0][0] - before[heap[0][1] + 1] > free:
            heappop(heap)
        if not heap:
            return None
        total, i = heap[0]
        if j == n:
            kept = [i]
            while i:
                i = parent[i]
                kept.append(i)
            return kept[::-1]
        parent[j] = i
        if total + sizes[j] <= room:
            heappush(heap, (total + sizes[j], j))


def least_shelf(sizes):
    before = [0] + np.cumsum(sizes, dtype=np.int64).tolist()
    sizes = [int(x) for x in sizes]
    low, high = max(sizes), before[-1]
    best = [0]
    while low < high:
        room = (low + high) // 2
        kept = plan(sizes, before, room)
        if kept is None:
            low = room + 1
        else:
            high, best = room, kept
    return high, best[-1] + 1 - len(best), best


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
