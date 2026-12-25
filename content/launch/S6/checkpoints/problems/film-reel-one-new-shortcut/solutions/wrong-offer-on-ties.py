import sys
import heapq

FAR = 10**18



def best_shortcut(n, roads, offers):
    # roads and offers are lists of (a, b, minutes). Return (time, offer_number).
    graph = [[] for _ in range(n + 1)]
    for a, b, t in roads:
        graph[a].append((b, t))
        graph[b].append((a, t))

    def times(source):
        dist = [FAR] * (n + 1)
        dist[source] = 0
        heap = [(0, source)]
        while heap:
            d, u = heapq.heappop(heap)
            if d > dist[u]:
                continue
            for v, t in graph[u]:
                if d + t < dist[v]:
                    dist[v] = d + t
                    heapq.heappush(heap, (d + t, v))
        return dist

    start, end = times(1), times(n)
    best, pick = start[n], 0
    for i, (a, b, w) in enumerate(offers, 1):
        time = min(start[a] + w + end[b], start[b] + w + end[a])  # viz: offer
        if time < FAR and time <= best and (pick == 0 or time < best):
            best, pick = time, i
    return (-1 if best >= FAR else best), pick


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    edges = [tuple(data[3 + 3 * i:6 + 3 * i]) for i in range(m + k)]
    print(*best_shortcut(n, edges[:m], edges[m:]))


main()
