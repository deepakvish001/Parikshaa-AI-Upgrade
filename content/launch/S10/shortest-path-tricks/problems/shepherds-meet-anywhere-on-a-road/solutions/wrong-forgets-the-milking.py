import sys
import heapq


def earliest_meeting(n, roads, shepherds):
    # roads holds (u, v, len), shepherds holds (s, r). Return twice the minute, or -1.
    adj = [[] for _ in range(n + 1)]
    for u, v, length in roads:
        adj[u].append((v, length))
        adj[v].append((u, length))
    none = float("inf")
    times = []
    for start, ready in shepherds:
        far = [none] * (n + 1)
        far[start] = 0
        heap = [(0, start)]
        while heap:
            d, u = heapq.heappop(heap)
            if d != far[u]:
                continue
            for v, length in adj[u]:
                if d + length < far[v]:
                    far[v] = d + length
                    heapq.heappush(heap, (d + length, v))
        times.append(far)
    at = list(zip(*times))
    best = min(2 * max(at[v]) for v in range(1, n + 1))
    for u, v, length in roads:
        if max(at[u]) == none:
            continue
        pairs = sorted(zip(at[u], at[v]), reverse=True)
        behind = pairs[0][1]  # viz: road
        for a, b in pairs[1:]:
            if b > behind:
                best = min(best, a + behind + length)
                behind = b
    return -1 if best == none else best + 2 * max(r for _, r in shepherds)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    roads = [tuple(data[3 + 3 * i:6 + 3 * i]) for i in range(m)]
    at = 3 + 3 * m
    shepherds = [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(k)]
    print(earliest_meeting(n, roads, shepherds))


main()
