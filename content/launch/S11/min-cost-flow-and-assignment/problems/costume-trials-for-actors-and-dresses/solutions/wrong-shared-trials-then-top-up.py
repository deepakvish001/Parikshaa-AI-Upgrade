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


def cheapest_trials(n, m, a, b, w):
    if max(a) > m or max(b) > n:
        return -1
    bonus = 10**6
    s, t = n + m, n + m + 1
    g = [[] for _ in range(n + m + 2)]
    for i in range(n):
        add_edge(g, s, i, a[i], -bonus)
        add_edge(g, s, i, 0, 0)
        for j in range(m):
            add_edge(g, i, n + j, 1, w[i][j])
    for j in range(m):
        add_edge(g, n + j, t, b[j], -bonus)
        add_edge(g, n + j, t, 0, 0)
    total = bonus * (sum(a) + sum(b))
    while True:
        units, cost = augment(g, s, t, 0)
        if units == 0:
            done = [[g[i][k][1] == 0 for k in range(len(g[i])) if n <= g[i][k][0] < n + m] for i in range(n)]
            paid = sum(w[i][j] for i in range(n) for j in range(m) if done[i][j])
            need_row = [a[i] - sum(done[i]) for i in range(n)]
            need_col = [b[j] - sum(done[i][j] for i in range(n)) for j in range(m)]
            for i in range(n):
                for j in sorted(range(m), key=lambda j: w[i][j]):
                    if need_row[i] > 0 and not done[i][j]:
                        done[i][j] = True
                        need_row[i] -= 1
                        need_col[j] -= 1
                        paid += w[i][j]
            for j in range(m):
                for i in sorted(range(n), key=lambda i: w[i][j]):
                    if need_col[j] > 0 and not done[i][j]:
                        done[i][j] = True
                        need_col[j] -= 1
                        paid += w[i][j]
            return paid
        total += units * cost  # viz: path


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    a = data[2:2 + n]
    b = data[2 + n:2 + n + m]
    start = 2 + n + m
    w = [data[start + i * m: start + (i + 1) * m] for i in range(n)]
    print(cheapest_trials(n, m, a, b, w))


main()
