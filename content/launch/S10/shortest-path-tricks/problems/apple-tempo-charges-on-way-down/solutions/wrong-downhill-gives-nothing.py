import sys
import heapq


def least_charge(n, capacity, height, roads):
    # height[0] is village 1. roads holds (u, v, len). Return a list of n values.
    adj = [[] for _ in range(n)]
    for u, v, length in roads:
        adj[u - 1].append((v - 1, length))
        adj[v - 1].append((u - 1, length))
    none = capacity + 1
    need = [none] * n
    need[n - 1] = 0
    heap = [(height[n - 1], n - 1)]
    while heap:
        key, v = heapq.heappop(heap)
        if key != need[v] + height[v]:
            continue
        for u, length in adj[v]:  # viz: settle
            value = max(0, length + height[v] - height[u]) + need[v]
            value = min(value, none)
            if value < need[u]:
                need[u] = value
                heapq.heappush(heap, (value + height[u], u))
    return [-1 if x == none else x for x in need]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, capacity = data[:3]
    height = data[3:3 + n]
    roads = [tuple(data[3 + n + 3 * i:6 + n + 3 * i]) for i in range(m)]
    print(*least_charge(n, capacity, height, roads))


main()
