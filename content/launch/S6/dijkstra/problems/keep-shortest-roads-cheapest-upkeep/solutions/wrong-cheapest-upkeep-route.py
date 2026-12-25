import sys
import heapq


def shortest(graph, source):
    dist = [-1] * len(graph)
    dist[source] = 0
    heap = [(0, source)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, w in graph[u]:
            nd = d + w
            if dist[v] == -1 or nd < dist[v]:
                dist[v] = nd
                heapq.heappush(heap, (nd, v))
    return dist


def cheapest_upkeep(n, roads):
    # roads: list of (u, v, length, upkeep). Return the least total upkeep.
    graph = [[] for _ in range(n + 1)]
    for u, v, w, c in roads:
        graph[u].append((v, w))
        graph[v].append((u, w))
    full = [[] for _ in range(n + 1)]
    for u, v, w, c in roads:
        full[u].append((v, w, c))
        full[v].append((u, w, c))
    best = [None] * (n + 1)
    best[1] = (0, 0)
    keep = [0] * (n + 1)
    heap = [(0, 0, 1)]
    while heap:
        d, total, u = heapq.heappop(heap)
        if (d, total) > best[u]:
            continue
        for v, w, c in full[u]:
            key = (d + w, total + c)
            if best[v] is None or key < best[v]:
                best[v] = key
                keep[v] = c
                heapq.heappush(heap, (d + w, total + c, v))
    return sum(keep[2:])


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    roads = [tuple(data[2 + 4 * i:6 + 4 * i]) for i in range(m)]
    print(cheapest_upkeep(n, roads))


main()
