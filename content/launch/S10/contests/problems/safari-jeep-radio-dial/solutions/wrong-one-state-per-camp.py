import sys


def quickest_drive(n, m, s, u, v, w, c):
    # Track i joins u[i] and v[i], takes w[i] minutes on channel c[i]. Return the fewest minutes, or -1.
    shift = 1 << 30
    keys = {shift + s}
    for i in range(m):
        keys.add(u[i] * shift + c[i])
        keys.add(v[i] * shift + c[i])
    keys = sorted(keys)
    where = {key: i for i, key in enumerate(keys)}
    graph = [[] for _ in keys]
    for i in range(1, len(keys)):
        if keys[i] // shift == keys[i - 1] // shift:
            turn = keys[i] - keys[i - 1]
            graph[i].append((i - 1, turn))
            graph[i - 1].append((i, turn))
    for i in range(m):
        a, b = where[u[i] * shift + c[i]], where[v[i] * shift + c[i]]
        graph[a].append((b, w[i]))
        graph[b].append((a, w[i]))
    if n == 1:
        return 0
    start = where[shift + s]
    dist = [-1] * len(keys)
    dist[start] = 0
    heap = [(0, start)]
    first, at = {}, {}
    while heap:
        d, x = heapq.heappop(heap)
        if d != dist[x]:
            continue
        if keys[x] // shift == n:
            return d
        here = keys[x] // shift
        if first.setdefault(here, keys[x] % shift) != keys[x] % shift and d > at[here]:
            continue
        at.setdefault(here, d)
        for y, cost in graph[x]:
            if dist[y] < 0 or d + cost < dist[y]:
                dist[y] = d + cost
                heapq.heappush(heap, (d + cost, y))
    return -1


def main():
    data = sys.stdin.read().split()
    n, m, s = int(data[0]), int(data[1]), int(data[2])
    u = [int(x) for x in data[3::4]]
    v = [int(x) for x in data[4::4]]
    w = [int(x) for x in data[5::4]]
    c = [int(x) for x in data[6::4]]
    print(quickest_drive(n, m, s, u, v, w, c))


import heapq

main()
