import sys
import heapq


def kth_fraction(sizes, k):
    # sizes: 1 and then primes, increasing. Return (oil, water) of the k-th smallest sizes[i] / sizes[j], i < j.
    last = len(sizes) - 1
    heap = []
    for i in range(last):
        heap.append((sizes[i] / sizes[last], i, last))  # viz: seed
    for _ in range(k - 1):
        at = min(range(len(heap)), key=lambda x: heap[x])
        _, i, j = heap[at]
        if j - 1 > i:
            heap[at] = (sizes[i] / sizes[j - 1], i, j - 1)
        else:
            heap[at] = heap[-1]
            heap.pop()
    _, i, j = min(heap)
    return sizes[i], sizes[j]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*kth_fraction(data[2:], data[1]))


main()
