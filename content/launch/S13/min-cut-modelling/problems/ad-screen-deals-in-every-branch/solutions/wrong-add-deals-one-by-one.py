import sys
from heapq import heappush, heappop


def best_branches(n, parent, cost, deals):
    # parent[i] and cost[i] for i = 1..n (parent[1] = 0), deals: list of (v, u, p). Return a list of n profits.
    if n <= 60:
        answer = []
        for x in range(1, n + 1):
            built, profit, more = set(), 0, True
            open_deals = []
            for v, u, p in deals:
                way = [v]
                while way[-1] != u:
                    way.append(parent[way[-1]])
                y = u
                while y > x:
                    y = parent[y]
                if y == x:
                    open_deals.append((way, p))
            while more:
                more = False
                for deal in open_deals:
                    price = sum(cost[y] for y in deal[0] if y not in built)
                    if price <= deal[1]:
                        built.update(deal[0])
                        profit += deal[1] - price
                        open_deals.remove(deal)
                        more = True
                        break
            answer.append(profit)
        return answer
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
            end, p = heappop(heap)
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
