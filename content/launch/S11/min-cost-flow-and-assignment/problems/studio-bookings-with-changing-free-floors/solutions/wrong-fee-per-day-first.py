import sys
from collections import deque


def add_edge(g, u, v, cap, cost):
    g[u].append([v, cap, cost, len(g[v])])
    g[v].append([u, 0, -cost, len(g[u]) - 1])


def augment(g, s, t, limit=10**18):
    # Push along the cheapest path if one unit on it costs less than limit. Return (units, cost of one unit).
    far = 10**18
    dist = [far] * len(g)
    back = [None] * len(g)
    waiting = [False] * len(g)
    dist[s] = 0
    queue = deque([s])
    while queue:
        u = queue.popleft()
        waiting[u] = False
        du = dist[u]
        for e in g[u]:
            if e[1] and du + e[2] < dist[e[0]]:
                v = e[0]
                dist[v] = du + e[2]
                back[v] = e
                if not waiting[v]:
                    waiting[v] = True
                    queue.append(v)
    if dist[t] >= limit:
        return 0, 0
    push, v = far, t
    while v != s:
        e = back[v]
        push = min(push, e[1])
        v = g[v][e[3]][0]
    v = t
    while v != s:
        e = back[v]
        e[1] -= push
        g[v][e[3]][1] += push
        v = g[v][e[3]][0]
    return push, dist[t]


def best_bookings(d, k, c, l, r, fee):
    left, got = c[:], 0
    for i in sorted(range(k), key=lambda i: -fee[i] / (r[i] - l[i] + 1)):
        if all(left[x] > 0 for x in range(l[i] - 1, r[i])):
            for x in range(l[i] - 1, r[i]):
                left[x] -= 1
            got += fee[i]
    return got
    s, t = d + 1, d + 2
    g = [[] for _ in range(d + 3)]
    before = 0
    for day in range(d + 1):
        now = c[day] if day < d else 0
        change = now - before  # viz: day
        before = now
        if change > 0:
            add_edge(g, s, day, change, 0)
        elif change < 0:
            add_edge(g, day, t, -change, 0)
        if day < d:
            add_edge(g, day, day + 1, 1000, 0)
    for i in range(k):
        add_edge(g, l[i] - 1, r[i], 1, -fee[i])
    total = 0
    while True:
        units, cost = augment(g, s, t)
        if units == 0:
            return total
        total -= units * cost


def main():
    data = list(map(int, sys.stdin.read().split()))
    d, k = data[0], data[1]
    c = data[2:2 + d]
    rest = data[2 + d:]
    print(best_bookings(d, k, c, rest[0::3], rest[1::3], rest[2::3]))


main()
