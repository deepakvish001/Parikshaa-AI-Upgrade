import sys
import heapq


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    graph = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, w = data[3 + 3 * i:6 + 3 * i]
        graph[u].append((v, w))
        graph[v].append((u, w))
    best = [-1] * (n + 1)
    best[1] = 0
    heap = [(0, 0, 1)]
    while heap:
        d, c, u = heapq.heappop(heap)
        if d > best[u]:
            continue
        for v, w in graph[u]:
            nd = d if c == k - 1 else d + w
            if best[v] == -1 or nd < best[v]:
                best[v] = nd
                heapq.heappush(heap, (nd, (c + 1) % k, v))
    print(best[n])


main()
