import sys
import heapq


def kth_fraction(sizes, k):
    # sizes: 1 and then primes, increasing. Return (oil, water) of the k-th smallest sizes[i] / sizes[j], i < j.
    last = len(sizes) - 1
    heap = []
    for i in range(last):
        heap.append((sizes[i] / sizes[last], i, last))  # viz: seed
    heapq.heapify(heap)
    for _ in range(k - 1):
        _, i, j = heapq.heappop(heap)  # viz: take
        if j - 1 > i:
            heapq.heappush(heap, (sizes[i] / sizes[j - 1], i, j - 1))
    _, i, j = heap[0]
    return sizes[i], sizes[j]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*kth_fraction(data[2:], data[1]))


main()
