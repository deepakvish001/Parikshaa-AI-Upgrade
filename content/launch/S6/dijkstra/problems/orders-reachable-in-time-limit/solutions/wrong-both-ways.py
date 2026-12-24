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


def orders_in_time(n, lanes, orders, limit):
    # lanes: list of (u, v, minutes), one way from u to v. limit is T.
    graph = [[] for _ in range(n + 1)]
    for u, v, w in lanes:
        graph[u].append((v, w))
        graph[v].append((u, w))
    dist = shortest(graph, 1)
    return sum(1 for p in orders if 0 <= dist[p] <= limit)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k, limit = data[:4]
    lanes = [tuple(data[4 + 3 * i:7 + 3 * i]) for i in range(m)]
    print(orders_in_time(n, lanes, data[4 + 3 * m:], limit))


main()
