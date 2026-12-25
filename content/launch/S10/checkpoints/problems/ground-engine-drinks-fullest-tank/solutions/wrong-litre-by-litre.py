import sys
import heapq


def main():
    data = sys.stdin.buffer.read().split()
    k = int(data[1])
    heap = [(-int(x), i) for i, x in enumerate(data[2:])]
    heapq.heapify(heap)
    for _ in range(k):
        x, i = heap[0]
        heapq.heapreplace(heap, (x + 1, i))
    print(i + 1, -(x + 1))


main()
