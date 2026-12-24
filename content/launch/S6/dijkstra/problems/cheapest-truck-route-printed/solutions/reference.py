import sys
import heapq


def route_sheet(n, roads):
    # roads: list of (u, v, toll). Return [total, 1, ..., n], or [] if there is no route.
    graph = [[] for _ in range(n + 1)]
    for u, v, w in roads:
        graph[u].append((v, w))
        graph[v].append((u, w))
    dist = [-1] * (n + 1)
    hops = [0] * (n + 1)
    came = [0] * (n + 1)
    dist[1] = 0
    heap = [(0, 1)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, w in graph[u]:
            nd = d + w
            if dist[v] == -1 or nd < dist[v]:
                dist[v], hops[v], came[v] = nd, hops[u] + 1, u  # viz: better
                heapq.heappush(heap, (nd, v))
            elif nd == dist[v] and (hops[u] + 1, u) < (hops[v], came[v]):
                hops[v], came[v] = hops[u] + 1, u  # viz: tie
    if dist[n] == -1:
        return []
    route = [n]
    while route[-1] != 1:
        route.append(came[route[-1]])
    return [dist[n]] + route[::-1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(m)]
    answer = route_sheet(n, roads)
    if answer:
        print(answer[0])
        print(*answer[1:])
    else:
        print(-1)


main()
