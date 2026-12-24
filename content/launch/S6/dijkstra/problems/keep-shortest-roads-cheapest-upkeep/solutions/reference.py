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
                dist[v] = nd  # viz: relax
                heapq.heappush(heap, (nd, v))
    return dist


def cheapest_upkeep(n, roads):
    # roads: list of (u, v, length, upkeep). Return the least total upkeep.
    graph = [[] for _ in range(n + 1)]
    for u, v, w, c in roads:
        graph[u].append((v, w))
        graph[v].append((u, w))
    dist = shortest(graph, 1)
    keep = [-1] * (n + 1)
    for a, b, w, c in roads:
        for u, v in ((a, b), (b, a)):
            if dist[u] + w == dist[v] and (keep[v] == -1 or c < keep[v]):
                keep[v] = c  # viz: keep
    return sum(keep[2:])


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    roads = [tuple(data[2 + 4 * i:6 + 4 * i]) for i in range(m)]
    print(cheapest_upkeep(n, roads))


main()
