import sys


def clashing_pairs(n, edges, gangs):
    # edges is a list of (u, v); gangs is a list of lists of cells.
    near = [[] for _ in range(n + 1)]
    for u, v in edges:
        near[u].append(v)
        near[v].append(u)
    parent = [0] * (n + 1)
    depth = [0] * (n + 1)
    order = [1]
    for u in order:
        for v in near[u]:
            if v != parent[u]:
                parent[v] = u
                depth[v] = depth[u] + 1
                order.append(v)
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    for u in reversed(order[1:]):
        p = parent[u]
        size[p] += size[u]
        if not heavy[p] or size[u] > size[heavy[p]]:
            heavy[p] = u
    head = [0] * (n + 1)
    visit = [0] * (n + 1)
    stack = [1]
    head[1] = 1
    clock = 0
    while stack:
        u = stack.pop()
        visit[u] = clock
        clock += 1
        for v in near[u]:
            if v != parent[u] and v != heavy[u]:
                head[v] = v
                stack.append(v)
        if heavy[u]:
            head[heavy[u]] = head[u]
            stack.append(heavy[u])

    def meet(a, b):
        while head[a] != head[b]:
            if depth[head[a]] < depth[head[b]]:
                a, b = b, a
            a = parent[head[a]]
        return a if depth[a] < depth[b] else b

    cover = [0] * (n + 1)
    tops = [0] * (n + 1)
    heads = []
    for gang in gangs:
        cells = sorted(gang, key=visit.__getitem__)
        top = cells[0]
        cover[cells[0]] += 1
        for a, b in zip(cells, cells[1:]):
            c = meet(a, b)
            cover[b] += 1
            cover[c] -= 1
            if depth[c] < depth[top]:
                top = c
        cover[parent[top]] -= 1  # viz: mark
        tops[top] += 1
        heads.append(top)
    for u in reversed(order[1:]):
        cover[parent[u]] += cover[u]
    total = 0
    for top in heads:
        total += cover[top] - 1  # viz: count
    return total - sum(t * (t - 1) // 2 for t in tops)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    edges = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n - 1)]
    at = 2 * n
    gangs = []
    for _ in range(m):
        k = data[at]
        gangs.append(data[at + 1:at + 1 + k])
        at += 1 + k
    print(clashing_pairs(n, edges, gangs))


main()
