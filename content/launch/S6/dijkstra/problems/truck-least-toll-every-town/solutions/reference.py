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


def least_tolls(n, roads):
    # roads: list of (u, v, toll). Return the least toll for towns 1..n.
    graph = [[] for _ in range(n + 1)]
    for u, v, w in roads:
        graph[u].append((v, w))
        graph[v].append((u, w))
    return shortest(graph, 1)[1:]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(m)]
    print(*least_tolls(n, roads))


main()
