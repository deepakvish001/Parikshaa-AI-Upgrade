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

def best_cut(n, load, pump, u, v):
    order, par, _ = root_tree(n, 1, u, v)
    heavy = [0] + load
    rooms = [0] + pump
    for x in reversed(order[1:]):
        heavy[par[x]] += heavy[x]  # viz: add
        rooms[par[x]] += rooms[x]
    best = (-1, -1)
    for i in range(n - 1):
        low = v[i] if par[v[i]] == u[i] else u[i]
        if 0 < rooms[low] < rooms[1]:
            d = abs(heavy[1] - 2 * heavy[low])
            if best[0] == -1 or d < best[1]:
                best = (i + 1, d)
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    rest = data[2 * n + 1:]
    cable, d = best_cut(n, data[1:n + 1], data[n + 1:2 * n + 1], rest[0::2], rest[1::2])
    print(-1) if cable == -1 else print(cable, d)


main()
