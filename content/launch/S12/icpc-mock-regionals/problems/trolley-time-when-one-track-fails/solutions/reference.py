import sys


def detour_times(n, edges):
    m = len(edges)
    near = [[] for _ in range(n + 1)]
    for i, (u, v, w) in enumerate(edges):
        near[u].append((v, w, i))
        near[v].append((u, w, i))

    def dijkstra(source):
        dist = [-1] * (n + 1)
        parent = [0] * (n + 1)
        via = [-1] * (n + 1)
        order = []
        best = {source: 0}
        heap = [(0, source, 0, -1)]
        while heap:
            d, x, p, e = heapq.heappop(heap)
            if dist[x] >= 0:
                continue
            dist[x], parent[x], via[x] = d, p, e
            order.append(x)  # viz: settle
            for y, w, i in near[x]:
                if dist[y] < 0 and (y not in best or d + w < best[y]):
                    best[y] = d + w
                    heapq.heappush(heap, (d + w, y, x, i))
        return dist, parent, via, order

    d1, p1, via1, order1 = dijkstra(1)
    if d1[n] < 0:
        return [-1] * m
    dn, pn, _, ordern = dijkstra(n)
    path = [n]
    while path[-1] != 1:
        path.append(p1[path[-1]])
    path.reverse()
    steps = len(path) - 1
    on_path = [False] * m
    for x in path[1:]:
        on_path[via1[x]] = True
    left = [-1] * (n + 1)
    right = [-1] * (n + 1)
    for i, x in enumerate(path):
        left[x] = right[x] = i
    for x in order1:
        if left[x] < 0:
            left[x] = left[p1[x]]
    for x in ordern:
        if right[x] < 0:
            right[x] = right[pn[x]]
    found = []
    for i, (u, v, w) in enumerate(edges):
        if on_path[i] or d1[u] < 0:
            continue
        for a, b in ((u, v), (v, u)):
            if left[a] < right[b]:
                found.append((d1[a] + w + dn[b], left[a], right[b]))
    found.sort()
    nxt = list(range(steps + 1))
    best = [-1] * steps
    for value, low, high in found:
        i = low
        while True:
            while nxt[i] != i:
                nxt[i] = nxt[nxt[i]]
                i = nxt[i]
            if i >= high:
                break
            best[i] = value
            nxt[i] = i + 1  # viz: fill
    answer = [d1[n]] * m
    for k, x in enumerate(path[1:]):
        answer[via1[x]] = best[k]
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    edges = [(data[2 + 3 * i], data[3 + 3 * i], data[4 + 3 * i]) for i in range(m)]
    print(*detour_times(n, edges))


import heapq

main()
