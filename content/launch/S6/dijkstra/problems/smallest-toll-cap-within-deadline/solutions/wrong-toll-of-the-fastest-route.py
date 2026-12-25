import sys
import heapq


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, limit = data[:3]
    graph = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, t, toll = data[3 + 4 * i:7 + 4 * i]
        graph[u].append((v, t, toll))
        graph[v].append((u, t, toll))
    best = [None] * (n + 1)
    best[1] = (0, 0)
    heap = [(0, 0, 1)]
    while heap:
        d, top, u = heapq.heappop(heap)
        if (d, top) > best[u]:
            continue
        for v, t, toll in graph[u]:
            offer = (d + t, max(top, toll))
            if best[v] is None or offer < best[v]:
                best[v] = offer
                heapq.heappush(heap, (offer[0], offer[1], v))
    print(best[n][1] if best[n] is not None and best[n][0] <= limit else -1)


main()
