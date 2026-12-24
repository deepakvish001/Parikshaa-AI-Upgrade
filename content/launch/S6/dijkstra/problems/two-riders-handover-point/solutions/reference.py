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


def handover(n, streets, a, b, c):
    # streets: list of (u, v, minutes). Return [minute, point], or [] if impossible.
    graph = [[] for _ in range(n + 1)]
    for u, v, w in streets:
        graph[u].append((v, w))
        graph[v].append((u, w))
    one, two, three = shortest(graph, a), shortest(graph, b), shortest(graph, c)
    best = []
    for x in range(1, n + 1):
        if one[x] >= 0 and two[x] >= 0 and three[x] >= 0:
            minute = max(one[x], two[x]) + three[x]
            if not best or minute < best[0]:
                best = [minute, x]
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, a, b, c = data[:5]
    streets = [tuple(data[5 + 3 * i:8 + 3 * i]) for i in range(m)]
    answer = handover(n, streets, a, b, c)
    print(*answer) if answer else print(-1)


main()
