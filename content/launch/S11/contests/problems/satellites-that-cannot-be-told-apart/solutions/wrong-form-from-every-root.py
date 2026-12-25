import sys


def twins(n, model, links):
    # model[1..n]. Return a list: the number of twins of satellites 1..n.
    near = [[] for _ in range(n + 1)]
    for u, v in links:
        near[u].append(v)
        near[v].append(u)
    known = {}
    codes = []
    for start in range(1, n + 1):
        up = [0] * (n + 1)
        walk = [start]
        for x in walk:
            for y in near[x]:
                if y != up[x]:
                    up[y] = x
                    walk.append(y)
        code = [0] * (n + 1)
        for x in reversed(walk):
            key = (model[x], tuple(sorted(code[y] for y in near[x] if y != up[x])))
            code[x] = known.setdefault(key, len(known) + 1)
        codes.append(code[start])
    total = {}
    for c in codes:
        total[c] = total.get(c, 0) + 1
    return [total[c] for c in codes]
    degree = [len(near[x]) for x in range(n + 1)]
    layer = [x for x in range(1, n + 1) if degree[x] <= 1]
    left = n
    while left > 2:
        left -= len(layer)
        inner = []
        for x in layer:
            for y in near[x]:
                degree[y] -= 1
                if degree[y] == 1:
                    inner.append(y)
        layer = inner
    root = layer[0]
    color = model[:]
    if len(layer) == 2:
        a, b = layer
        root = n + 1
        near[a][near[a].index(b)] = root
        near[b][near[b].index(a)] = root
        near.append([a, b])
        color.append(0)
    parent = [0] * len(near)
    order = [root]
    for x in order:
        for y in near[x]:
            if y != parent[x]:
                parent[y] = x
                order.append(y)
    shape = [0] * len(near)
    shapes = {}
    for x in reversed(order):
        key = (color[x], tuple(sorted(shape[y] for y in near[x] if y != parent[x])))
        shape[x] = shapes.setdefault(key, len(shapes) + 1)  # viz: shape
    group = [0] * len(near)
    groups = {}
    for x in order:
        key = (group[parent[x]], shape[x])
        group[x] = groups.setdefault(key, len(groups) + 1)
    size = [0] * (len(groups) + 1)
    for x in range(1, n + 1):
        size[group[x]] += 1
    return [size[group[x]] for x in range(1, n + 1)]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    model = [0] + [int(x) for x in data[1:n + 1]]
    links = [(int(data[n + 1 + 2 * i]), int(data[n + 2 + 2 * i])) for i in range(n - 1)]
    print(*twins(n, model, links))


main()
