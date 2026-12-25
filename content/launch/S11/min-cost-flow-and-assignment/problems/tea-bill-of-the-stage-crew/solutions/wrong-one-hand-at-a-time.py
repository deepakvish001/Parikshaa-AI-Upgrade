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


def cheapest_crew(n, m, c, d):
    held, paid = [0] * m, 0
    for i in range(n):
        options = [(d[i][j] + c[j] * (2 * held[j] + 1), j) for j in range(m) if d[i][j] >= 0]
        if not options:
            return -1
        price, j = min(options)
        held[j] += 1
        paid += price
    return paid
    s, t = n + m, n + m + 1
    g = [[] for _ in range(n + m + 2)]
    for i in range(n):
        add_edge(g, s, i, 1, 0)
        for j in range(m):
            if d[i][j] >= 0:
                add_edge(g, i, n + j, 1, d[i][j])
    for j in range(m):
        for k in range(1, n + 1):
            add_edge(g, n + j, t, 1, c[j] * (2 * k - 1))
    total = 0
    for hand in range(1, n + 1):
        units, cost = augment(g, s, t)
        if units == 0:
            return -1
        total += cost  # viz: hand
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    c = data[2:2 + m]
    d = [data[2 + m + i * m: 2 + m + (i + 1) * m] for i in range(n)]
    print(cheapest_crew(n, m, c, d))


main()
