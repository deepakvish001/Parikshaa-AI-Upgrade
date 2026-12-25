import sys


def places_after(n, tracks, asked):
    # tracks holds (u, v, w). Return one count for every value of asked.
    near = [[] for _ in range(n + 1)]
    for u, v, w in tracks:
        near[u].append((v, w))
        near[v].append((u, w))

    def distances(start):
        dist = [float("inf")] * (n + 1)
        dist[start] = 0
        heap = [(0, start)]
        while heap:
            d, x = heapq.heappop(heap)
            if d > dist[x]:
                continue
            for y, w in near[x]:
                if d + w < dist[y]:
                    dist[y] = d + w
                    heapq.heappush(heap, (d + w, y))
        return dist

    first, last = distances(1), distances(n)
    total = first[n]
    if total == float("inf"):
        return [0] * len(asked)
    starts, ends = [], []
    for u, v, w in tracks:
        for a, b in ((u, v), (v, u)):
            if first[a] + w + last[b] == total:
                starts.append(first[a])  # viz: keep
                ends.append(first[a] + w)
    at = sorted(first[v] for v in range(1, n + 1) if first[v] + last[v] == total)
    pairs = set(zip(starts, ends))
    starts = sorted(a for a, b in pairs)
    ends = sorted(b for a, b in pairs)
    counts = []
    for x in asked:
        inside = bisect.bisect_left(starts, x) - bisect.bisect_right(ends, x)
        counts.append(inside + bisect.bisect_right(at, x) - bisect.bisect_left(at, x))  # viz: ask
    return counts


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    tracks = [tuple(data[3 + 3 * i:6 + 3 * i]) for i in range(m)]
    print(*places_after(n, tracks, data[3 + 3 * m:]))


import bisect
import heapq
main()
