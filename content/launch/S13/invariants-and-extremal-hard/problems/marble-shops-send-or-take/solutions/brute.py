import sys
import heapq


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    up = data[1:n]
    rest = data[n:]
    have, want, cost = rest[:n], rest[n:2 * n], rest[2 * n:]
    if sum(have) != sum(want):
        print(-1)
        return
    near = [[] for _ in range(n)]
    for i, p in enumerate(up):
        near[i + 1].append(p - 1)
        near[p - 1].append(i + 1)
    start, goal = tuple(have), tuple(want)
    dist = {start: 0}
    heap = [(0, start)]
    while heap:
        d, now = heapq.heappop(heap)
        if now == goal:
            print(d)
            return
        if d > dist[now]:
            continue
        for v in range(n):
            for sign in (1, -1):
                new = list(now)
                new[v] -= sign * len(near[v])
                for u in near[v]:
                    new[u] += sign
                new = tuple(new)
                if d + cost[v] < dist.get(new, 1 << 60):
                    dist[new] = d + cost[v]
                    heapq.heappush(heap, (d + cost[v], new))


main()
