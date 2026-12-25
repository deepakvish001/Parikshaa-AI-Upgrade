import heapq
import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    graph = [[] for _ in range(n + 1)]
    for i in range(m):
        a, b, t = data[3 + 3 * i:6 + 3 * i]
        graph[a].append((b, t))
        graph[b].append((a, t))

    def solve():
        dist = [10**18] * (n + 1)
        dist[1] = 0
        heap = [(0, 1)]
        while heap:
            d, u = heapq.heappop(heap)
            if d > dist[u]:
                continue
            for v, t in graph[u]:
                if d + t < dist[v]:
                    dist[v] = d + t
                    heapq.heappush(heap, (d + t, v))
        return dist[n]

    best, pick = solve(), 0
    for i in range(k):
        a, b, w = data[3 + 3 * (m + i):6 + 3 * (m + i)]
        graph[a].append((b, w))
        graph[b].append((a, w))
        time = solve()
        graph[a].pop()
        graph[b].pop()
        if time < best:
            best, pick = time, i + 1
    print(-1 if best >= 10**18 else best, pick)


main()
