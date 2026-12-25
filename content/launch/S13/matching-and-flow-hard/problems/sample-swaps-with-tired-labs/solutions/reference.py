import sys


def best_swaps(h, offers):
    # offers holds (u, v, w) with laboratories counted from 1. Return the largest profit.
    from heapq import heappush, heappop
    n = len(h)
    source, sink = 2 * n, 2 * n + 1       # j receives at node j and sends at node n + j
    graph = [[] for _ in range(2 * n + 2)]
    to, cap, price = [], [], []

    def add(a, b, c, p):
        graph[a].append(len(to))
        to.append(b)
        cap.append(c)
        price.append(p)
        graph[b].append(len(to))
        to.append(a)
        cap.append(0)
        price.append(-p)

    sent, received = [0] * n, [0] * n
    extra, missing = [0] * n, [0] * n
    profit = 0
    for u, v, w in offers:
        u -= 1
        v -= 1
        sent[u] += 1
        received[v] += 1
        if w > 0:                         # accepted: the edge can only be undone, for w
            profit += w
            extra[v] += 1
            missing[u] += 1
            add(v, n + u, 1, w)
        else:
            add(n + u, v, 1, -w)
    for j in range(n):
        for x in range(1, min(sent[j], received[j]) + 1):
            add(j, n + j, 1, h[j] * (2 * x - 1))
        if extra[j]:
            add(source, j, extra[j], 0)
        if missing[j]:
            add(n + j, sink, missing[j], 0)
    left = sum(extra)
    height = [0] * (2 * n + 2)
    inf = 10 ** 18
    while left:
        dist = [inf] * (2 * n + 2)
        came = [-1] * (2 * n + 2)
        dist[source] = 0
        heap = [(0, source)]
        while heap:
            d, a = heappop(heap)
            if d > dist[a]:
                continue
            base = d + height[a]
            for e in graph[a]:
                if cap[e]:
                    b = to[e]
                    nd = base + price[e] - height[b]
                    if nd < dist[b]:
                        dist[b] = nd
                        came[b] = e
                        heappush(heap, (nd, b))
        for a in range(2 * n + 2):
            if dist[a] < inf:
                height[a] += dist[a]
        a = sink
        while a != source:
            e = came[a]
            cap[e] -= 1
            cap[e ^ 1] += 1
            a = to[e ^ 1]
        left -= 1
        profit -= height[sink]  # viz: repair
    return profit


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[:2]
    h = data[2:2 + n]
    rest = data[2 + n:]
    print(best_swaps(h, list(zip(rest[0::3], rest[1::3], rest[2::3]))))


main()
