import sys


def join_costs(n, q, u, v, w, k, a, c):
    # old tunnels u, v, w; offer j owns the next k[j] entries of a and c.
    # Return the q smallest total costs.
    levels = 14
    adj = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        adj[u[i]].append((v[i], w[i]))
        adj[v[i]].append((u[i], w[i]))
    parent = [1] * (n + 1)
    value = [0] * (n + 1)
    depth = [0] * (n + 1)
    tin = [0] * (n + 1)
    size = [1] * (n + 1)
    order = []
    stack = [1]
    while stack:
        x = stack.pop()
        tin[x] = len(order)
        order.append(x)
        for y, cost in adj[x]:
            if y != parent[x]:
                parent[y] = x
                value[y] = cost
                depth[y] = depth[x] + 1
                stack.append(y)
    for x in order[:0:-1]:
        size[parent[x]] += size[x]
    up, best = [parent], [value]
    for _ in range(levels - 1):
        p, val = up[-1], best[-1]
        up.append([p[p[x]] for x in range(n + 1)])
        best.append([val[x] if val[x] > val[p[x]] else val[p[x]] for x in range(n + 1)])

    def lca(x, y):
        if depth[x] < depth[y]:
            x, y = y, x
        gap, level = depth[x] - depth[y], 0
        while gap:
            if gap & 1:
                x = up[level][x]
            gap >>= 1
            level += 1
        if x == y:
            return x
        for level in range(levels - 1, -1, -1):
            row = up[level]
            if row[x] != row[y]:
                x, y = row[x], row[y]
        return parent[x]

    def dearest(x, top):
        gap, level, result = depth[x] - depth[top], 0, 0
        while gap:
            if gap & 1:
                if best[level][x] > result:
                    result = best[level][x]
                x = up[level][x]
            gap >>= 1
            level += 1
        return result

    base = sum(w)
    out = []
    at = 0
    for j in range(q):
        ends, costs = a[at:at + k[j]], c[at:at + k[j]]
        at += k[j]
        marked = sorted(set(ends), key=tin.__getitem__)
        nodes = set(marked)
        for x, y in zip(marked, marked[1:]):
            nodes.add(lca(x, y))
        nodes = sorted(nodes, key=tin.__getitem__)
        index = {x: i for i, x in enumerate(nodes)}
        hamlet = len(nodes)
        edges = [(cost, index[x], hamlet) for x, cost in zip(ends, costs)]
        total = base
        chain = []
        for x in nodes:
            while chain and tin[x] >= tin[chain[-1]] + size[chain[-1]]:
                chain.pop()
            if chain:
                top = chain[-1]
                weight = dearest(x, top)
                total -= weight
                edges.append((weight, index[x], index[top]))
            chain.append(x)
        dsu = list(range(hamlet + 1))
        edges.sort()
        for weight, x, y in edges:
            while dsu[x] != x:
                dsu[x] = x = dsu[dsu[x]]
            while dsu[y] != y:
                dsu[y] = y = dsu[dsu[y]]
            if x != y:
                dsu[x] = y
                total += weight
        first = min(range(len(ends)), key=costs.__getitem__)
        total = base + costs[first]
        for i, x in enumerate(ends):
            if i != first and x != ends[first]:
                m = lca(x, ends[first])
                total -= max(0, max(dearest(x, m), dearest(ends[first], m)) - costs[i])
        out.append(total)  # viz: offer
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    e = 2 + 3 * (n - 1)
    u, v, w = data[2:e:3], data[3:e:3], data[4:e:3]
    k, a, c = [], [], []
    at = e
    for _ in range(q):
        size = data[at]
        k.append(size)
        a += data[at + 1:at + 1 + 2 * size:2]
        c += data[at + 2:at + 2 + 2 * size:2]
        at += 1 + 2 * size
    print(*join_costs(n, q, u, v, w, k, a, c), sep="\n")


main()
