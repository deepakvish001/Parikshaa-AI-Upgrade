import sys
import heapq


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    graph = [[] for _ in range(n + 1)]
    for i in range(m + q):
        u, v, w = data[3 + 3 * i:6 + 3 * i]
        graph[u].append((v, w if i < m else -w))
    dist = [None] * (n + 1)
    done = [False] * (n + 1)
    dist[1] = 0
    heap = [(0, 1)]
    while heap:
        d, u = heapq.heappop(heap)
        if done[u]:
            continue
        done[u] = True
        for v, w in graph[u]:
            if not done[v] and (dist[v] is None or d + w < dist[v]):
                dist[v] = d + w
                heapq.heappush(heap, (d + w, v))
    print("IMPOSSIBLE" if dist[n] is None else dist[n])


main()
