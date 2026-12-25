import sys
import heapq


def serving_warehouse(n, warehouses, roads):
    # roads: list of (u, v, km). Return the warehouse of towns 1..n (0 if none).
    graph = [[] for _ in range(n + 1)]
    for u, v, w in roads:
        graph[u].append((v, w))
        graph[v].append((u, w))
    dist = [-1] * (n + 1)
    owner = [0] * (n + 1)
    for s in warehouses:
        dist[s], owner[s] = 0, s
    heap = [(0, s) for s in warehouses]
    heapq.heapify(heap)
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, w in graph[u]:
            nd = d + 1
            if dist[v] == -1 or nd < dist[v]:
                dist[v], owner[v] = nd, owner[u]  # viz: nearer
                heapq.heappush(heap, (nd, v))
            elif nd == dist[v] and owner[u] < owner[v]:
                owner[v] = owner[u]  # viz: tie
    return owner[1:]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    warehouses = data[3:3 + k]
    roads = [tuple(data[3 + k + 3 * i:6 + k + 3 * i]) for i in range(m)]
    print(*serving_warehouse(n, warehouses, roads))


main()
