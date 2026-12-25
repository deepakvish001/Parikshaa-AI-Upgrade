import sys


def best_profit(n, p, orders):
    # orders is a list of (d, v). Return the largest total pay.
    heap = []
    total = 0
    for d, v in sorted(orders):
        heapq.heappush(heap, v)  # viz: take
        total += v
        if len(heap) > d - d // p:
            total -= heapq.heappop(heap)  # viz: drop
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, p = data[0], data[1]
    orders = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    print(best_profit(n, p, orders))


import heapq

main()
