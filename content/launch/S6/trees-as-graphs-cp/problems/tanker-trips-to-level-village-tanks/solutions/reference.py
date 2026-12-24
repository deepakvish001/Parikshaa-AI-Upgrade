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

def tanker_metres(n, cap, bal, u, v, w):
    order, par, up = root_tree(n, 1, u, v, w)
    extra = [0] + bal
    total = 0
    for x in reversed(order[1:]):
        trips = (abs(extra[x]) + cap - 1) // cap
        total += trips * up[x]  # viz: road
        extra[par[x]] += extra[x]
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, cap = data[0], data[1]
    rest = data[n + 2:]
    print(tanker_metres(n, cap, data[2:n + 2], rest[0::3], rest[1::3], rest[2::3]))


main()
