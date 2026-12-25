import sys


def cheapest_kettles(c, edges, k):
    n = len(c)
    near = [[] for _ in range(n + 1)]
    for a, b in edges:
        near[a].append(b)
        near[b].append(a)
    up = [0] * (n + 1)
    order = [1]
    for v in order:
        for u in near[v]:
            if u != up[v]:
                up[u] = v
                order.append(u)
    huge = 1 << 60
    own = [0] * (n + 1)
    spare = [0] * (n + 1)
    child = [0] * (n + 1)
    parent = [0] * (n + 1)
    for v in reversed(order):
        rest = 0
        extra = huge
        gains = []
        for u in near[v]:
            if u == up[v]:
                continue
            alone = min(own[u], child[u])
            rest += alone
            extra = min(extra, spare[u] - alone)
            if alone > parent[u]:
                gains.append(alone - parent[u])
        gains.sort(reverse=True)
        kettle = c[v - 1] + rest
        own[v] = kettle - sum(gains[:k])
        spare[v] = kettle - sum(gains[:k - 1])
        child[v] = rest + extra
        parent[v] = rest  # viz: room
    return min(own[1], child[1])


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    c = data[2:2 + n]
    edges = [(data[i], data[i + 1]) for i in range(2 + n, len(data), 2)]
    print(cheapest_kettles(c, edges, k))


main()
