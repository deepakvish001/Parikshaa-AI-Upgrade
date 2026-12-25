import sys
from heapq import heappush, heappop


def worst_case_time(n, roads):
    # roads is a list of (u, v, w). Return the guaranteed time from 1 to n, or -1.
    inf = 10**18
    near = [[] for _ in range(n + 1)]
    for i, (u, v, w) in enumerate(roads):
        near[u].append((v, w, i))
        near[v].append((u, w, i))
    dist = [inf] * (n + 1)
    up = [0] * (n + 1)
    used = [-1] * (n + 1)
    depth = [0] * (n + 1)
    dist[n] = 0
    queue = [(0, n)]
    while queue:
        d, x = heappop(queue)
        if d > dist[x]:
            continue
        if x != n:
            depth[x] = depth[up[x]] + 1
        for y, w, i in near[x]:
            if d + w < dist[y]:
                dist[y] = d + w
                up[y] = x
                used[y] = i
                heappush(queue, (d + w, y))
    tree = set(used)
    outside = sorted((dist[u] + w + dist[v], u, v) for i, (u, v, w) in enumerate(roads) if i not in tree and dist[u] < inf)
    detour = [inf] * (n + 1)
    jump = list(range(n + 1))

    def find(x):
        while jump[x] != x:
            jump[x] = jump[jump[x]]
            x = jump[x]
        return x

    for total, u, v in outside:
        a, b = find(u), find(v)
        while a != b:
            if depth[a] < depth[b]:
                a, b = b, a
            detour[a] = total - dist[a]  # viz: detour
            jump[a] = up[a]
            a = find(a)
    value = [inf] * (n + 1)
    value[n] = 0
    queue = [(0, n)]
    while queue:
        d, x = heappop(queue)
        if d > value[x]:
            continue
        for y, w, i in near[x]:
            cost = max(detour[y], d + w)
            if cost < value[y]:
                value[y] = cost  # viz: value
                heappush(queue, (cost, y))
    def plain(closed):
        far = {1: 0}
        heap = [(0, 1)]
        while heap:
            d, x = heappop(heap)
            if x == n:
                return d
            if d > far[x]:
                continue
            for y, w, i in near[x]:
                if i != closed and d + w < far.get(y, inf):
                    far[y] = d + w
                    heappush(heap, (d + w, y))
        return inf

    route = []
    x = 1
    while x != n and dist[1] < inf:
        route.append(used[x])
        x = up[x]
    answer = max([plain(i) for i in route[:60]], default=inf)
    return answer if answer < inf else -1


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m = next(data), next(data)
    roads = [(next(data), next(data), next(data)) for _ in range(m)]
    print(worst_case_time(n, roads))


main()
