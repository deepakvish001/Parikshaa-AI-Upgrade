import sys
import heapq


def guaranteed_time(n, closures, roads):
    # roads holds (u, v, w). Return the guaranteed time, or -1.
    adj = [[] for _ in range(n + 1)]
    for u, v, w in roads:
        adj[u].append((v, w))
        adj[v].append((u, w))
    none = 10**18
    layers = []
    for k in range(closures + 1):
        floor = [0] * (n + 1)
        for u in range(1, n):
            if len(adj[u]) <= k:
                floor[u] = none
                continue
            for j in range(1, k + 1):
                pass
        value = [none] * (n + 1)
        left = [k] * (n + 1)
        heap = [(0, n)]
        value[n] = 0
        first = True
        while heap:
            d, v = heapq.heappop(heap)
            if not first:
                if value[v] < none or v == n:
                    continue
                if left[v]:
                    left[v] -= 1
                    continue
                value[v] = d
            first = False
            for u, w in adj[v]:
                if value[u] == none:
                    heapq.heappush(heap, (d + w, u))
        layers.append(value)
    return layers[closures][1] if layers[closures][1] < none else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, closures = data[:3]
    roads = [tuple(data[3 + 3 * i:6 + 3 * i]) for i in range(m)]
    print(guaranteed_time(n, closures, roads))


main()
