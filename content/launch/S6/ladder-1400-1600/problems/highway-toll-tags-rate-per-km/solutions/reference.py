import sys


def cheapest_trip(n, rate, price, roads):
    near = [[] for _ in range(n + 1)]
    for u, v, length in roads:
        near[u].append((v, length))
        near[v].append((u, length))
    seen = [0] * (n + 1)
    heap = [(0, 1, 10)]
    while heap:
        cost, u, k = heapq.heappop(heap)
        if seen[u] >> k & 1:
            continue
        seen[u] |= 1 << k  # viz: settle
        if u == n:
            return cost
        r = rate[u - 1]
        if r and not seen[u] >> r & 1:
            heapq.heappush(heap, (cost + price[u - 1], u, r))
        for v, length in near[u]:
            if not seen[v] >> k & 1:
                heapq.heappush(heap, (cost + length * k, v, k))
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    rest = data[2 + 2 * n:]
    roads = [rest[3 * i:3 * i + 3] for i in range(m)]
    print(cheapest_trip(n, data[2:2 + 2 * n:2], data[3:3 + 2 * n:2], roads))


import heapq

main()
