import heapq
import sys


def min_cost(a, d, k):
    # A min-heap of (current price, stall). The top is always the cheapest laddoo on offer.
    heap = [(a[i], i) for i in range(len(a))]
    heapq.heapify(heap)
    total = 0
    for step in range(k):
        price, i = heapq.heappop(heap)
        total += price  # viz: buy
        # Stall i now asks d[i] more for its next laddoo: put it back with the new price.
        heapq.heappush(heap, (price + d[i], i))  # viz: raise
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    d = [int(x) for x in data[2 + n:2 + 2 * n]]
    print(min_cost(a, d, k))


main()
