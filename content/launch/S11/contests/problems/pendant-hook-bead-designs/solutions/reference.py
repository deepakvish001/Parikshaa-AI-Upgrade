import sys


def hook_designs(n, colour, wires):
    # colour[i] is the colour of bead i + 1; wires holds pairs (u, v). Return (looks, alone).
    near = [[] for _ in range(n + 1)]
    for u, v in wires:
        near[u].append(v)
        near[v].append(u)
    degree = [len(x) for x in near]
    layer = [v for v in range(1, n + 1) if degree[v] <= 1]
    left = n
    while left > 2:
        left -= len(layer)
        inner = []
        for v in layer:
            for w in near[v]:
                degree[w] -= 1
                if degree[w] == 1:
                    inner.append(w)
        layer = inner
    root = layer[0]
    if len(layer) == 2:
        a, b = layer
        root = 0
        near[a][near[a].index(b)] = 0
        near[b][near[b].index(a)] = 0
        near[0] = [a, b]
    parent = [-1] * (n + 1)
    order = [root]
    for v in order:
        for w in near[v]:
            if w != parent[v]:
                parent[w] = v
                order.append(w)
    codes = {}
    below = [[] for _ in range(n + 1)]
    part = [0] * (n + 1)
    for v in reversed(order):
        below[v].sort()
        key = (colour[v - 1] if v else 0, tuple(below[v]))
        part[v] = codes.setdefault(key, len(codes))
        if v != root:
            below[parent[v]].append(part[v])
    places = {}
    look = [0] * (n + 1)
    for v in order[1:]:
        key = (look[parent[v]], part[v])
        look[v] = places.setdefault(key, len(places) + 1)  # viz: look
    count = [0] * (len(places) + 1)
    for v in range(1, n + 1):
        count[look[v]] += 1
    return sum(1 for x in count if x), count.count(1)


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    colour = data[1:n + 1]
    wires = list(zip(data[n + 1::2], data[n + 2::2]))
    print(*hook_designs(n, colour, wires))


main()
