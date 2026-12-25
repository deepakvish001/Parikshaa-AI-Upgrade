import sys


def kinds_of_villages(n, roads):
    # roads is a list of (u, v). Return (number_of_kinds, size_of_largest_kind).
    near = [[] for _ in range(n + 2)]
    for u, v in roads:
        near[u].append(v)
        near[v].append(u)
    degree = [len(near[a]) for a in range(n + 2)]
    layer = [a for a in range(1, n + 1) if degree[a] <= 1]
    left = n
    while left > 2:
        left -= len(layer)
        after = []
        for a in layer:
            for b in near[a]:
                degree[b] -= 1
                if degree[b] == 1:
                    after.append(b)
        layer = after
    root = layer[0]
    if len(layer) == 2:
        a, b = layer
        root = n + 1
        near[a][near[a].index(b)] = root
        near[b][near[b].index(a)] = root
        near[root] = [a, b]
    parent = [0] * (n + 2)
    order = [root]
    for a in order:
        for b in near[a]:
            if b != parent[a]:
                parent[b] = a
                order.append(b)
    shapes = {}
    code = [0] * (n + 2)
    kids = [[] for _ in range(n + 2)]
    for a in reversed(order):
        kids[a].sort()
        code[a] = shapes.setdefault(tuple(kids[a]), len(shapes))  # viz: shape
        kids[parent[a]].append(code[a])
    kinds = {}
    kind = [0] * (n + 2)
    count = {}
    depth = [0] * (n + 2)
    for a in order[1:]:
        depth[a] = depth[parent[a]] + 1
    for a in order[1:]:
        kind[a] = kinds.setdefault((depth[a], code[a]), len(kinds) + 1)
        if a <= n:
            count[kind[a]] = count.get(kind[a], 0) + 1
    if root <= n:
        count[0] = 1
    return len(count), max(count.values())


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    roads = [(data[i], data[i + 1]) for i in range(1, 2 * n - 1, 2)]
    print(*kinds_of_villages(n, roads))


main()
