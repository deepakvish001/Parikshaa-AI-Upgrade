import sys
from collections import deque


def cheapest_heights(n, k, cost, pairs):
    # cost[i][x] for places 0..n-1, pairs holds (a, b, w, d) with places from 1. Return the smallest total.
    def price(high):
        total = sum(cost[i][x] for i, x in enumerate(high))
        for a, b, w, d in pairs:
            gap = abs(high[a - 1] - high[b - 1])
            if gap > d:
                return 10 ** 15
            total += w * gap
        return total

    now = min(([x] * n for x in range(k)), key=price)
    best = price(now)
    changed = True
    while changed:
        changed = False
        for i in range(n):
            for x in range(k):
                trial = now[:]
                trial[i] = x
                value = price(trial)
                if value < best:
                    now, best, changed = trial, value, True
    return best
    far = 10 ** 12
    steps = k - 1
    source = n * steps
    sink = source + 1
    head = [[] for _ in range(sink + 1)]
    to, room = [], []

    def edge(u, v, forward, backward=0):
        head[u].append(len(to))
        to.append(v)
        room.append(forward)
        head[v].append(len(to))
        to.append(u)
        room.append(backward)

    for i in range(n):
        base = i * steps
        edge(source, base, cost[i][0])  # viz: chain
        for x in range(1, steps):
            edge(base + x - 1, base + x, cost[i][x], far)
        edge(base + steps - 1, sink, cost[i][steps])
    for a, b, w, d in pairs:
        u, v = (a - 1) * steps, (b - 1) * steps
        for x in range(steps):
            edge(u + x, v + x, w, w)  # viz: link
            if x >= d:
                edge(u + x, v + x - d, far)
                edge(v + x, u + x - d, far)
    total = 0
    while True:
        level = [-1] * (sink + 1)
        level[source] = 0
        line = deque([source])
        while line:
            u = line.popleft()
            for e in head[u]:
                if room[e] and level[to[e]] < 0:
                    level[to[e]] = level[u] + 1
                    line.append(to[e])
        if level[sink] < 0:
            return total
        nxt = [0] * (sink + 1)
        path = []
        u = source
        while True:
            if u == sink:
                push = min(room[e] for e in path)
                for e in path:
                    room[e] -= push
                    room[e ^ 1] += push
                total += push
                path = []
                u = source
            out = head[u]
            while nxt[u] < len(out):
                e = out[nxt[u]]
                if room[e] and level[to[e]] == level[u] + 1:
                    break
                nxt[u] += 1
            if nxt[u] < len(out):
                path.append(out[nxt[u]])
                u = to[out[nxt[u]]]
            elif path:
                level[u] = -1
                u = to[path.pop() ^ 1]
            else:
                break


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, m = data[:3]
    cost = [data[3 + i * k:3 + (i + 1) * k] for i in range(n)]
    at = 3 + n * k
    pairs = [tuple(data[at + 4 * j:at + 4 * j + 4]) for j in range(m)]
    print(cheapest_heights(n, k, cost, pairs))


main()
