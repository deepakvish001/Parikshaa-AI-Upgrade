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

def longest_run(n, meters, u, v, w):
    start = meters[0]
    meters = list(range(1, n + 1))
    best = 0
    for _ in range(2):
        order, par, up = root_tree(n, start, u, v, w)
        dist = [0] * (n + 1)
        for x in order[1:]:
            dist[x] = dist[par[x]] + up[x]  # viz: go
        for m in meters:
            if dist[m] > best:
                best, start = dist[m], m
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    rest = data[2 + k:]
    print(longest_run(n, data[2:2 + k], rest[0::3], rest[1::3], rest[2::3]))


main()
