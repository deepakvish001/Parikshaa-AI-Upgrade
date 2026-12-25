import sys
from heapq import heappush, heappop


def best_branches(n, parent, cost, deals):
    # parent[i] and cost[i] for i = 1..n (parent[1] = 0), deals: list of (v, u, p). Return a list of n profits.
    depth = [0] * (n + 1)
    for x in range(2, n + 1):
        depth[x] = depth[parent[x]] + 1
    waiting = [[] for _ in range(n + 1)]
    for v, u, p in deals:
        heappush(waiting[v], (-depth[u], p))
    best = [0] * (n + 1)
    for x in range(n, 0, -1):
        heap = waiting[x]
        left = cost[x]
        while left and heap:
            i = max(range(len(heap)), key=lambda j: heap[j][1])
            end, p = heap[i]
            heap[i] = heap[-1]
            heap.pop()
            heap.sort()
            paid = min(left, p)
            left -= paid
            if paid < p:
                heappush(heap, (end, p - paid))
        kept = 0
        while heap and heap[0][0] == -depth[x]:
            kept += heappop(heap)[1]
        best[x] += kept  # viz: station
        up = parent[x]
        best[up] += best[x]
        if len(heap) > len(waiting[up]):
            heap, waiting[up] = waiting[up], heap
        for deal in heap:
            heappush(waiting[up], deal)
        waiting[x] = None
    return best[1:]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    parent = [0, 0] + data[2:n + 1]
    cost = [0] + data[n + 1:2 * n + 1]
    rest = data[2 * n + 1:]
    deals = [(rest[3 * i], rest[3 * i + 1], rest[3 * i + 2]) for i in range(m)]
    print(*best_branches(n, parent, cost, deals))


main()
