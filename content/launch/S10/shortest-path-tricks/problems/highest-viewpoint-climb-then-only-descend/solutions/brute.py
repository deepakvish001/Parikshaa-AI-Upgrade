import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, limit = data[:3]
    h = [0] + data[3:3 + n]
    near = [[] for _ in range(n + 1)]
    for i in range(3 + n, 3 + n + 3 * m, 3):
        u, v, w = data[i:i + 3]
        near[u].append((v, w))
        near[v].append((u, w))
    best = None
    for top in range(1, n + 1):
        dist = {top: 0}
        heap = [(0, top)]
        while heap:
            d, x = heapq.heappop(heap)
            if d > dist[x]:
                continue
            for y, w in near[x]:
                if h[y] <= h[x] and d + w < dist.get(y, 10 ** 18):
                    dist[y] = d + w
                    heapq.heappush(heap, (d + w, y))
        if 1 in dist and n in dist and dist[1] + dist[n] <= limit:
            found = (-h[top], dist[1] + dist[n])
            if best is None or found < best:
                best = found
    if best is None:
        print(-1)
    else:
        print(-best[0], best[1])


import heapq
main()
