import sys
from collections import deque

BIG = 10**9


def quietest_plan(n, k, cost, corridors, limits):
    # cost[i][t-1] is the cost of level t for cell i (0-based). Cells in corridors and limits are 1-based.
    # corridors: (a, b, w). limits: (a, b, d), meaning level a - level b <= d. Return the smallest cost, or -1.
    size = 2 + n * (k - 1)
    graph = [[] for _ in range(size)]
    to, cap = [], []

    def node(cell, t):
        # the node that answers "is the level of this cell at least t?"
        if t <= 1:
            return 0
        if t > k:
            return 1
        return 2 + cell * (k - 1) + t - 2

    def link(u, v, forward, backward=0):
        graph[u].append(len(to))
        to.append(v)
        cap.append(forward)
        graph[v].append(len(to))
        to.append(u)
        cap.append(backward)

    for i in range(n):
        for t in range(1, k + 1):
            link(node(i, t), node(i, t + 1), cost[i][t - 1])
        for t in range(2, k):
            link(node(i, t + 1), node(i, t), BIG)
    for a, b, w in corridors:
        for t in range(2, k + 1):
            link(node(a - 1, t), node(b - 1, t), w, w)
    for a, b, d in limits:
        for t in range(1, k + 1):
            u, v = node(a - 1, t), node(b - 1, t - d)
            if v != 0:
                link(u, v, BIG)

    flow = 0
    while True:
        level = [-1] * size
        level[0] = 0
        queue = deque([0])
        while queue:
            u = queue.popleft()
            for e in graph[u]:
                if cap[e] and level[to[e]] < 0:
                    level[to[e]] = level[u] + 1
                    queue.append(to[e])
        if level[1] < 0:
            return flow
        nxt = [0] * size
        path = []
        u = 0
        while True:
            if u == 1:
                push = min(cap[e] for e in path)
                for e in path:
                    cap[e] -= push
                    cap[e ^ 1] += push
                flow += push  # viz: push
                if flow >= BIG:
                    return -1
                path = []
                u = 0
                continue
            edges = graph[u]
            i = nxt[u]
            while i < len(edges) and not (cap[edges[i]] and level[to[edges[i]]] == level[u] + 1):
                i += 1
            nxt[u] = i
            if i < len(edges):
                path.append(edges[i])
                u = to[edges[i]]
            elif u == 0:
                break
            else:
                level[u] = -1
                u = to[path.pop() ^ 1]
                nxt[u] += 1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, m, r = data[:4]
    at = 4
    cost = []
    for i in range(n):
        cost.append(data[at:at + k])
        at += k
    corridors = [data[at + 3 * j:at + 3 * j + 3] for j in range(m)]
    at += 3 * m
    limits = [data[at + 3 * j:at + 3 * j + 3] for j in range(r)]
    print(quietest_plan(n, k, cost, corridors, limits))


main()
