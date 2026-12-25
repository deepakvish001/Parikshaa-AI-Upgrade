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

def overloaded(n, need, u, v, cap):
    order, par, up = root_tree(n, 1, u, v, cap)
    load = [0] + need
    bad = 0
    for x in reversed(order[1:]):
        if load[x] > up[x]:  # viz: check
            bad += 1
        load[par[x]] += load[x]
    return bad


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    rest = data[n + 1:]
    print(overloaded(n, data[1:n + 1], rest[0::3], rest[1::3], rest[2::3]))


main()
