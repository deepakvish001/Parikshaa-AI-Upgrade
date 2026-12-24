import sys


def root_tree(n, root, u, v, w=None):
    g = [[] for _ in range(n + 1)]
    for a, b, c in zip(u, v, w or [1] * len(u)):
        g[a].append((b, c))
        g[b].append((a, c))
    par = [0] * (n + 1)
    up = [0] * (n + 1)
    order = [root]
    for x in order:
        for y, c in g[x]:
            if y != par[x]:
                par[y] = x
                up[y] = c
                order.append(y)
    return order, par, up

def best_site(n, sites, u, v, length):
    order, par, up = root_tree(n, 1, u, v, list(range(1, n)))
    real, length = length, [1] * (n - 1)
    cost = [0] * (n + 1)
    for x in order[1:]:
        i = up[x] - 1
        if v[i] == par[x]:
            cost[1] += length[i]
    for x in order[1:]:
        i = up[x] - 1
        step = length[i] if u[i] == par[x] else -length[i]
        cost[x] = cost[par[x]] + step  # viz: move
    total, site = min((cost[s], s) for s in sites)
    return site, total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    rest = data[2 + k:]
    print(*best_site(n, data[2:2 + k], rest[0::3], rest[1::3], rest[2::3]))


main()
