import heapq
import sys


def kth_cheapest(a, b, k):
    a = sorted(a)
    b = sorted(b)
    n, m = len(a), len(b)
    # Row i is the sorted list a[i] + b[0], a[i] + b[1], ... One entry per row in the heap:
    # (price, i, j). Only the first min(n, k) rows can matter: row i starts at a[i] + b[0],
    # and the i rows before it start no higher.
    heap = [(a[i] + b[0], i, 0) for i in range(min(n, k))]
    heapq.heapify(heap)
    for taken in range(1, k + 1):
        price, i, j = heapq.heappop(heap)  # viz: pop
        if taken == k:
            return price
        if j + 1 < m:
            heapq.heappush(heap, (a[i] + b[j + 1], i, j + 1))  # viz: push
    return -1


def main():
    data = sys.stdin.buffer.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:3 + n]]
    b = [int(x) for x in data[3 + n:3 + n + m]]
    print(kth_cheapest(a, b, k))


main()
