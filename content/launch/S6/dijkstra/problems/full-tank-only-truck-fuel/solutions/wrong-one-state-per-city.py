import sys
import heapq


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, cap = data[:3]
    price = [0] + data[3:3 + n]
    graph = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, w = data[3 + n + 3 * i:6 + n + 3 * i]
        graph[u].append((v, w))
        graph[v].append((u, w))
    best = [None] * (n + 1)
    best[1] = 0
    heap = [(0, 0, 1)]
    while heap:
        d, f, u = heapq.heappop(heap)
        if d > best[u]:
            continue
        for v, w in graph[u]:
            if w > cap:
                continue
            if w <= f:
                nd, left = d, f - w
            else:
                nd, left = d + price[u] * (cap - f), cap - w
            if best[v] is None or nd < best[v]:
                best[v] = nd
                heapq.heappush(heap, (nd, left, v))
    print(-1 if best[n] is None else best[n])


main()
