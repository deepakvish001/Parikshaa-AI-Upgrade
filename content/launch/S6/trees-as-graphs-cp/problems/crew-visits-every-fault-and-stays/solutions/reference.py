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

def crew_metres(n, s, faults, u, v, w):
    order, par, up = root_tree(n, s, u, v, w)
    dist = [0] * (n + 1)
    for x in order[1:]:
        dist[x] = dist[par[x]] + up[x]
    holds = [False] * (n + 1)
    for f in faults:
        holds[f] = True
    total = 0
    for x in reversed(order[1:]):
        if holds[x]:
            holds[par[x]] = True
            total += 2 * up[x]  # viz: need
    return total - max(dist[f] for f in faults)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s, k = data[0], data[1], data[2]
    rest = data[3 + k:]
    print(crew_metres(n, s, data[3:3 + k], rest[0::3], rest[1::3], rest[2::3]))


main()
