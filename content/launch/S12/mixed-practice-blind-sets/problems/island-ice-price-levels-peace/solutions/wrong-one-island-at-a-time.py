import sys


BIG = 10 ** 12


def least_trouble(n, K, cost, rules):
    # cost[i][j] is island i at level j + 1; rules are (t, u, v, w) with islands from 1. Return the total or -1.
    def price(level):
        total = sum(cost[i][level[i]] for i in range(n))
        broken = 0
        for t, u, v, w in rules:
            gap = level[u - 1] - level[v - 1]
            if t == 1:
                total += w * max(0, gap)
            elif gap > w:
                broken += gap - w
        return broken, total

    level = [min(range(K), key=lambda j: cost[i][j]) for i in range(n)]
    moved = True
    while moved:
        moved = False
        for i in range(n):
            for j in range(K):
                trial = level[:i] + [j] + level[i + 1:]
                if price(trial) < price(level):
                    level, moved = trial, True
    broken, total = price(level)
    return -1 if broken else total
    sys.setrecursionlimit(5000)
    nodes = n * (K - 1) + 2
    graph = [[] for _ in range(nodes)]

    def node(i, k):
        if k == 1:
            return 0
        if k > K:
            return 1
        return 2 + i * (K - 1) + k - 2

    def join(a, b, forward, backward):
        first = [b, forward, None]
        second = [a, backward, first]
        first[2] = second
        graph[a].append(first)
        graph[b].append(second)

    for i in range(n):
        for k in range(1, K + 1):
            join(node(i, k), node(i, k + 1), cost[i][k - 1], BIG)
    for t, u, v, w in rules:
        if t == 1:
            for k in range(2, K + 1):
                join(node(u - 1, k), node(v - 1, k), w, 0)
        else:
            for k in range(max(1, w + 2), K + 1):
                join(node(u - 1, k), node(v - 1, k - w), BIG, 0)
    level = []
    pointer = []

    def push(a, limit):
        if a == 1:
            return limit
        edges = graph[a]
        while pointer[a] < len(edges):
            edge = edges[pointer[a]]
            b = edge[0]
            if edge[1] and level[b] == level[a] + 1:
                got = push(b, min(limit, edge[1]))
                if got:
                    edge[1] -= got
                    edge[2][1] += got
                    return got
            pointer[a] += 1
        return 0

    flow = 0
    while flow < BIG:
        level = [-1] * nodes
        level[0] = 0
        queue = [0]
        for a in queue:
            for edge in graph[a]:
                if edge[1] and level[edge[0]] < 0:
                    level[edge[0]] = level[a] + 1
                    queue.append(edge[0])
        if level[1] < 0:
            break
        pointer = [0] * nodes  # viz: phase
        while flow < BIG:
            got = push(0, BIG)
            if not got:
                break
            flow += got  # viz: push
    return -1 if flow >= BIG else flow


def main():
    data = sys.stdin.read().split()
    n, K, m = int(data[0]), int(data[1]), int(data[2])
    cost = [[int(x) for x in data[3 + i * K:3 + (i + 1) * K]] for i in range(n)]
    at = 3 + n * K
    rules = [tuple(int(x) for x in data[at + 4 * r:at + 4 * r + 4]) for r in range(m)]
    print(least_trouble(n, K, cost, rules))


main()
