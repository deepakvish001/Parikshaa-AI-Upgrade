import sys


def best_income(lo, hi, offers):
    # offers is a list of (l, r, v). Return the largest total, or None when the limits cannot be met.
    days, n = len(lo), len(offers)
    if any(x > n for x in lo):
        return None
    source, sink = days + 1, days + 2
    graph = [[] for _ in range(days + 3)]

    def add(a, b, cap, cost):
        graph[a].append([b, cap, cost, len(graph[b])])
        graph[b].append([a, 0, -cost, len(graph[a]) - 1])

    extra = [0] * (days + 1)
    extra[0] += n
    extra[days] -= n
    for d in range(days):
        top = min(hi[d], n)
        add(d, d + 1, top - lo[d], 0)
        extra[d] -= n - top
        extra[d + 1] += n - top
    for l, r, v in offers:
        add(l - 1, r, 1, -v)  # viz: offer
    need = 0
    for x in range(days + 1):
        if extra[x] > 0:
            add(source, x, extra[x], 0)
            need += extra[x]
        elif extra[x] < 0:
            add(x, sink, -extra[x], 0)
    inf = float("inf")
    pot = [inf] * (days + 3)
    pot[source] = 0
    for x in [source] + list(range(days + 1)):
        for y, cap, cost, _ in graph[x]:
            if cap > 0 and pot[x] + cost < pot[y]:
                pot[y] = pot[x] + cost
    pot = [0 if p == inf else p for p in pot]
    total = 0
    while need:
        dist = [inf] * (days + 3)
        came = [None] * (days + 3)
        dist[source] = 0
        heap = [(0, source)]
        while heap:
            far, x = heapq.heappop(heap)
            if far > dist[x]:
                continue
            base = far + pot[x]
            for edge in graph[x]:
                y = edge[0]
                if edge[1] > 0 and base + edge[2] - pot[y] < dist[y]:
                    dist[y] = base + edge[2] - pot[y]
                    came[y] = (x, edge)
                    heapq.heappush(heap, (dist[y], y))
        if dist[sink] == inf:
            return None
        for x in range(days + 3):
            if dist[x] < inf:
                pot[x] += dist[x]
        send = need
        x = sink
        while x != source:
            x, edge = came[x]
            send = min(send, edge[1])
        x = sink
        while x != source:
            y, edge = came[x]
            edge[1] -= send
            graph[x][edge[3]][1] += send
            x = y
        need -= send
        if pot[sink] - pot[source] >= 0:
            break
        total += send * (pot[sink] - pot[source])
    return -total


def main():
    data = sys.stdin.read().split()
    days, n = int(data[0]), int(data[1])
    lo = [int(x) for x in data[2:2 + days]]
    hi = [int(x) for x in data[2 + days:2 + 2 * days]]
    rest = [int(x) for x in data[2 + 2 * days:]]
    offers = [tuple(rest[3 * j:3 * j + 3]) for j in range(n)]
    answer = best_income(lo, hi, offers)
    print("IMPOSSIBLE" if answer is None else answer)


import heapq

main()
