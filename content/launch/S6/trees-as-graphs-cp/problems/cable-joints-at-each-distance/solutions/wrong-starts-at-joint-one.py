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

def ring_sizes(n, s, u, v):
    order, par, _ = root_tree(n, 1, u, v)
    ring = [0] * (n + 1)
    counts = [1]
    for joint in order[1:]:
        ring[joint] = ring[par[joint]] + 1
        if ring[joint] == len(counts):
            counts.append(0)
        counts[ring[joint]] += 1  # viz: put
    return counts


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s = data[0], data[1]
    print(*ring_sizes(n, s, data[2::2], data[3::2]))


main()
