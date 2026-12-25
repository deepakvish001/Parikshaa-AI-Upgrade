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

def feeders(n, u, v):
    order, par, _ = root_tree(n, 1, u, v)
    result = [0] * n
    for gate in order[1:]:
        result[gate - 1] = par[gate]  # viz: feed
    return result


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(*feeders(n, data[1::2], data[2::2]))


main()
