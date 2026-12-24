import sys


def cheapest_fares(n, fee, flights):
    out = [[] for _ in range(n + 1)]
    for u, v, p in flights:
        out[u].append((v, p))
    best = [-1] * (n + 1)
    heap = [(0, 1)]
    while heap:
        cost, u = heapq.heappop(heap)
        if best[u] >= 0:
            continue
        best[u] = cost  # viz: settle
        extra = fee[u - 1] if u != 1 else 0
        for v, p in out[u]:
            if best[v] < 0:
                heapq.heappush(heap, (cost + extra + p, v))
    return best[1:]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    rest = data[2 + n:]
    flights = [tuple(rest[3 * i:3 * i + 3]) for i in range(m)]
    print(*cheapest_fares(n, data[2:2 + n], flights))


import heapq

main()
