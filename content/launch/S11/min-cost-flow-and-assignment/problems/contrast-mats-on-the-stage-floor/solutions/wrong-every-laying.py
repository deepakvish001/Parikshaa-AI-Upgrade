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


def best_mats(r, c, k, g):
    flat = [x for row in g for x in row]

    def go(i, taken, left):
        if left == 0:
            return 0
        if i == r * c:
            return -10**9
        best = go(i + 1, taken, left)
        if taken >> i & 1:
            return best
        if i % c + 1 < c and not taken >> (i + 1) & 1:
            best = max(best, abs(flat[i] - flat[i + 1]) + go(i + 1, taken | 1 << (i + 1), left - 1))
        if i + c < r * c:
            best = max(best, abs(flat[i] - flat[i + c]) + go(i + 1, taken | 1 << (i + c), left - 1))
        return best

    return max(-1, go(0, 0, k))
    s, t = r * c, r * c + 1
    graph = [[] for _ in range(r * c + 2)]
    for i in range(r):
        for j in range(c):
            here = i * c + j
            if (i + j) % 2:
                add_edge(graph, here, t, 1, 0)
                continue
            add_edge(graph, s, here, 1, 0)
            for x, y in ((i - 1, j), (i + 1, j), (i, j - 1), (i, j + 1)):
                if 0 <= x < r and 0 <= y < c:
                    add_edge(graph, here, x * c + y, 1, -abs(g[i][j] - g[x][y]))
    total = 0
    for mat in range(1, k + 1):
        units, cost = augment(graph, s, t)
        if units == 0:
            return -1
        total -= cost  # viz: mat
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c, k = data[0], data[1], data[2]
    g = [data[3 + i * c: 3 + (i + 1) * c] for i in range(r)]
    print(best_mats(r, c, k, g))


main()
