import sys


def best_desk(n, p, c, edges):
    # p[i], c[i] belong to hall i + 1. edges holds (u, v, w) with halls numbered from 1. Return (total, hall).
    near = [[] for _ in range(n)]
    for u, v, w in edges:
        near[u - 1].append((v - 1, w))
        near[v - 1].append((u - 1, w))
    parent = [-1] * n
    length = [0] * n
    order = [0]
    for v in order:
        for to, w in near[v]:
            if to != parent[v]:
                parent[to] = v
                length[to] = w
                order.append(to)
    people = sum(p)
    sub = p[:]
    down = [0] * n
    depth = [0] * n
    for v in order[1:]:
        depth[v] = depth[parent[v]] + length[v]
    walk = [0] * n
    walk[0] = sum(p[v] * depth[v] for v in range(n))
    for v in reversed(order[1:]):
        above = parent[v]
        sub[above] += sub[v]
        down[above] = max(down[above], down[v], length[v] * sub[v])  # viz: down
    up = [0] * n
    for v in order:
        first = second = 0
        for to, w in near[v]:
            if to == parent[v]:
                continue
            value = max(down[to], w * sub[to])
            if value > first:
                first, second = value, first
            elif value > second:
                second = value
        for to, w in near[v]:
            if to == parent[v]:
                continue
            sibling = second if max(down[to], w * sub[to]) == first else first
            up[to] = max(w * (people - sub[to]), up[v], sibling)
            walk[to] = walk[v] + w * (people - 2 * sub[to])  # viz: move
    def gain(v):
        best = 0
        for to, w in near[v]:
            best = max(best, w * (people - sub[v]) if to == parent[v] else w * sub[to])
        return best

    total, hall = min((c[v] + walk[v] - gain(v), v + 1) for v in range(n))
    return total, hall


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    p = [int(x) for x in data[1:n + 1]]
    c = [int(x) for x in data[n + 1:2 * n + 1]]
    rest = data[2 * n + 1:]
    edges = [(int(rest[i]), int(rest[i + 1]), int(rest[i + 2])) for i in range(0, len(rest), 3)]
    print(*best_desk(n, p, c, edges))


main()
