import sys


def cheapest_watch(t, lo, hi, offers):
    # offers[i] = (l, r, c). Return the smallest total fee, or -1 when the rules cannot be kept.
    hi = [max(len(offers), max(lo))] * t
    source, sink = t + 1, t + 2
    nodes = t + 3
    graph = [[] for _ in range(nodes)]

    def link(u, v, cap, cost):
        graph[u].append([v, cap, cost, len(graph[v])])
        graph[v].append([u, 0, -cost, len(graph[u]) - 1])

    need = 0
    before = 0
    for night in range(t + 1):
        now = hi[night] if night < t else 0
        change = now - before
        before = now
        if change > 0:
            link(source, night, change, 0)
            need += change
        elif change < 0:
            link(night, sink, -change, 0)
        if night < t:
            link(night, night + 1, hi[night] - lo[night], 0)
    for l, r, c in offers:
        link(l - 1, r, 1, c)
    inf = 1 << 60
    pot = [0] * nodes
    total = 0
    while need:
        dist = [inf] * nodes
        dist[source] = 0
        came = [None] * nodes
        heap = [(0, source)]
        while heap:
            d, u = heappop(heap)
            if d > dist[u]:
                continue
            base = d + pot[u]
            for e in graph[u]:
                if e[1]:
                    v = e[0]
                    nd = base + e[2] - pot[v]
                    if nd < dist[v]:  # viz: take
                        dist[v] = nd
                        came[v] = e
                        heappush(heap, (nd, v))
        if dist[sink] >= inf:
            return -1
        for u in range(nodes):
            if dist[u] < inf:
                pot[u] += dist[u]
        push = need
        v = sink
        while v != source:
            e = came[v]
            push = min(push, e[1])
            v = graph[e[0]][e[3]][0]
        v = sink
        while v != source:
            e = came[v]
            back = graph[e[0]][e[3]]
            e[1] -= push
            back[1] += push
            v = back[0]
        need -= push
        total += push * (pot[sink] - pot[source])
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    t, n = data[:2]
    lo = data[2:2 + t]
    hi = data[2 + t:2 + 2 * t]
    rest = iter(data[2 + 2 * t:2 + 2 * t + 3 * n])
    print(cheapest_watch(t, lo, hi, list(zip(rest, rest, rest))))


from heapq import heappush, heappop
main()
