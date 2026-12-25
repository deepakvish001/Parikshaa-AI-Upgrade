import sys
import heapq


def smallest_pass(n, limit, roads):
    # roads: list of (u, v, time, toll). Return the smallest toll level that arrives within limit, or -1.
    graph = [[] for _ in range(n + 1)]
    for u, v, t, toll in roads:
        graph[u].append((v, t, toll))
        graph[v].append((u, t, toll))

    def on_time(level):
        dist = [-1] * (n + 1)
        dist[1] = 0
        heap = [(0, 1)]
        while heap:
            d, u = heapq.heappop(heap)
            if d > dist[u]:
                continue
            for v, t, toll in graph[u]:
                nd = d + t
                if toll <= level and (dist[v] == -1 or nd < dist[v]):
                    dist[v] = nd
                    heapq.heappush(heap, (nd, v))
        return 0 <= dist[n] <= limit

    tolls = sorted(r[3] for r in roads)
    if not on_time(tolls[-1]):
        return -1
    low, high = 0, len(tolls) - 1
    while low < high:
        mid = (low + high) // 2
        if on_time(tolls[mid]):
            high = mid
        else:
            low = mid + 1
    return tolls[low]


def greedy_pass(n, limit, roads):
    graph = [[] for _ in range(n + 1)]
    for u, v, t, toll in roads:
        graph[u].append((v, t, toll))
        graph[v].append((u, t, toll))
    done = [False] * (n + 1)
    heap = [(0, 0, 1)]
    while heap:
        level, d, u = heapq.heappop(heap)
        if done[u] or d > limit:
            continue
        done[u] = True
        if u == n:
            return level
        for v, t, toll in graph[u]:
            if not done[v]:
                heapq.heappush(heap, (max(level, toll), d + t, v))
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, limit = data[:3]
    roads = [tuple(data[3 + 4 * i:7 + 4 * i]) for i in range(m)]
    print(greedy_pass(n, limit, roads))


main()
