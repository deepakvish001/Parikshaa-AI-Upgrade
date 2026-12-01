import sys
from heapq import heapify, heappop, heappush

out = []


def main():
    data = sys.stdin.buffer.read().split()
    m = int(data[0])
    lists = []
    p = 1
    for _ in range(m):
        length = int(data[p])
        lists.append([int(t) for t in data[p + 1:p + 1 + length]])
        p += 1 + length
    # heapq is a min-heap. A tuple (value, list, position) compares by value first, then by the
    # list number, so the top is always the smallest head among all lists.
    heap = [(lst[0], i, 0) for i, lst in enumerate(lists) if lst]
    heapify(heap)
    while heap:
        v, i, j = heappop(heap)
        out.append(v)                                                          # viz: take
        if j + 1 < len(lists[i]):
            heappush(heap, (lists[i][j + 1], i, j + 1))                        # viz: next
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
