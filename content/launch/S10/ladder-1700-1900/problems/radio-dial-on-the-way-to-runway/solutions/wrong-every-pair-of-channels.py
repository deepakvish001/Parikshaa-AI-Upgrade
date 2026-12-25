import sys


def fastest_taxi(n, s, up, down, edges):
    # Return the smallest total time, or -1. Each edge is (u, v, t, f).
    channels = [set() for _ in range(n + 1)]
    channels[1].add(s)
    for u, v, t, f in edges:
        channels[u].add(f)
        channels[v].add(f)
    ids = [None] * (n + 1)
    graph = []
    for x in range(1, n + 1):
        ordered = sorted(channels[x])
        first = len(graph)
        ids[x] = {f: first + i for i, f in enumerate(ordered)}
        graph.extend([] for _ in ordered)
        for i in range(1, len(ordered)):
            gap = ordered[i] - ordered[i - 1]
            graph[first + i - 1].append((first + i, gap * up))
            graph[first + i].append((first + i - 1, gap * down))
    for u, v, t, f in edges:
        a, b = ids[u][f], ids[v][f]
        graph[a].append((b, t))
        graph[b].append((a, t))
    if n == 1:
        return 0
    far = 1 << 60
    best = [far] * len(graph)
    start = ids[1][s]
    best[start] = 0
    queue = [(0, start)]
    goal = set(ids[n].values())
    where = {}
    for x in range(1, n + 1):
        for f, i in ids[x].items():
            where[i] = (x, f)
    graph = [[(to, c) for to, c in row if where[to][0] != where[i][0]] for i, row in enumerate(graph)]
    while queue:
        time, at = heappop(queue)
        if time > best[at]:
            continue
        if at in goal:  # viz: relax
            return time
        x, dial = where[at]
        for f, to in ids[x].items():
            total = time + ((f - dial) * up if f > dial else (dial - f) * down)
            if total < best[to]:
                best[to] = total
                heappush(queue, (total, to))
        for to, cost in graph[at]:
            if time + cost < best[to]:
                best[to] = time + cost
                heappush(queue, (time + cost, to))
    return -1


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, s, up, down = d[:5]
    edges = [tuple(d[5 + 4 * i:9 + 4 * i]) for i in range(m)]
    print(fastest_taxi(n, s, up, down, edges))


from heapq import heappush, heappop

main()
