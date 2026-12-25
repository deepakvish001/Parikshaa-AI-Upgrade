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
            if len(adj[u]) <= min(k, 1):
                floor[u] = none
                continue
            for j in range(1, min(k, 1) + 1):
                lower = layers[k - j]
                choices = sorted([w + lower[v] for v, w in adj[u]])
                floor[u] = max(floor[u], choices[j])
        value = [none] * (n + 1)
        value[n] = 0
        heap = [(0, n)]
        while heap:
            d, v = heapq.heappop(heap)
            if d != value[v]:
                continue
            for u, w in adj[v]:  # viz: settle
                time = max(floor[u], d + w)
                if time < value[u]:
                    value[u] = time
                    heapq.heappush(heap, (time, u))
        layers.append(value)
    return layers[closures][1] if layers[closures][1] < none else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, closures = data[:3]
    roads = [tuple(data[3 + 3 * i:6 + 3 * i]) for i in range(m)]
    print(guaranteed_time(n, closures, roads))


main()
