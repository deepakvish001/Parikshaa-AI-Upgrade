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


def cheapest_flips(n, m, u, v, w):
    diff = [0] * (n + 1)
    for i in range(m):
        diff[u[i]] += 1
        diff[v[i]] -= 1  # viz: count
    if any(x % 2 for x in diff):
        return -1
    s, t = 0, n + 1
    g = [[] for _ in range(n + 2)]
    for i in range(m):
        add_edge(g, u[i], v[i], 1, w[i])
    for x in range(1, n + 1):
        if diff[x] > 0:
            add_edge(g, s, x, diff[x] // 2, 0)
        elif diff[x] < 0:
            add_edge(g, x, t, -diff[x] // 2, 0)
    total = 0
    while True:
        units, cost = augment(g, s, t)
        if units == 0:
            return total
        total += units * cost
        for x in range(1, n + 1):
            for e in g[x]:
                if e[2] < 0:
                    e[1] = 0


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    print(cheapest_flips(n, m, data[2::3], data[3::3], data[4::3]))


main()
