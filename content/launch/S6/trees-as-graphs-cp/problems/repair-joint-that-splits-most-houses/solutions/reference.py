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

def worst_joint(n, home, u, v):
    order, par, _ = root_tree(n, 1, u, v)
    inside = [0] + home
    kept = [0] * (n + 1)
    total = sum(home)
    best, most = 0, -1
    for x in reversed(order):
        left = total - home[x - 1]
        upper = total - inside[x]
        lost = (left * (left - 1) - upper * (upper - 1)) // 2 - kept[x]
        if lost > most or (lost == most and x < best):
            best, most = x, lost
        inside[par[x]] += inside[x]
        kept[par[x]] += inside[x] * (inside[x] - 1) // 2  # viz: up
    return best, most


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    rest = data[n + 1:]
    print(*worst_joint(n, data[1:n + 1], rest[0::2], rest[1::2]))


main()
