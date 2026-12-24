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

def farthest_joint(n, s, u, v, w):
    order, par, up = root_tree(n, s, u, v, w)
    dist = [0] * (n + 1)
    best = s
    for joint in order[1:]:
        dist[joint] = dist[par[joint]] + up[joint]  # viz: go
        if dist[joint] > dist[best] or (dist[joint] == dist[best] and joint < best):
            best = joint
    return best, dist[best]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s = data[0], data[1]
    print(*farthest_joint(n, s, data[2::3], data[3::3], data[4::3]))


main()
