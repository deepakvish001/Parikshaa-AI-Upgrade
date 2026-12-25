import sys


def backup_cable(n, parent, length, lists):
    # parent[i], length[i] belong to the line above pole i (i = 2..n). Return a list, one total per list of poles.
    size = [1] * (n + 1)
    for v in range(n, 1, -1):
        size[parent[v]] += size[v]
    depth = [0] * (n + 1)
    dist = [0] * (n + 1)
    order = [0] * (n + 1)
    free = [1] * (n + 1)
    for v in range(2, n + 1):
        p = parent[v]
        depth[v] = depth[p] + 1
        dist[v] = dist[p] + length[v]
        order[v] = free[p]
        free[p] += size[v]
        free[v] = order[v] + 1
    jump = [[1, 1] + parent[2:]]
    for _ in range(15):
        j = jump[-1]
        jump.append([j[x] for x in j])

    def meet(x, y):
        if depth[x] < depth[y]:
            x, y = y, x
        steps, bit = depth[x] - depth[y], 0
        while steps:
            if steps & 1:
                x = jump[bit][x]
            steps >>= 1
            bit += 1
        if x == y:
            return x
        for level in reversed(jump):
            if level[x] != level[y]:
                x, y = level[x], level[y]
        return jump[0][x]

    totals = []
    where = [0] * (n + 1)
    listed = [False] * (n + 1)
    far = 10 ** 18
    for poles in lists:
        total = 0
        for x in poles:
            best = 10 ** 18
            for y in poles:
                if x != y:
                    best = min(best, dist[x] + dist[y] - 2 * dist[meet(x, y)])
            total += best
        totals.append(total)
        continue
        ranked = sorted(poles, key=order.__getitem__)
        nodes = set(ranked)
        for x, y in zip(ranked, ranked[1:]):
            nodes.add(meet(x, y))
        nodes = sorted(nodes, key=order.__getitem__)
        count = len(nodes)
        for v in poles:
            listed[v] = True
        up = [0] * count
        d1, s1, d2, s2 = [far] * count, [0] * count, [far] * count, [0] * count
        for i, v in enumerate(nodes):
            where[v] = i
            if listed[v]:
                d1[i], s1[i] = 0, v
            if i:
                up[i] = where[meet(nodes[i - 1], v)]

        def offer(i, d, s):
            if s == s1[i]:
                if d < d1[i]:
                    d1[i] = d
            elif d < d1[i]:
                d2[i], s2[i] = d1[i], s1[i]
                d1[i], s1[i] = d, s
            elif d < d2[i]:
                d2[i], s2[i] = d, s

        for i in range(count - 1, 0, -1):
            p = up[i]
            gap = dist[nodes[i]] - dist[nodes[p]]
            offer(p, d1[i] + gap, s1[i])  # viz: climb
            if s2[i]:
                offer(p, d2[i] + gap, s2[i])
        for i in range(1, count):
            p = up[i]
            gap = dist[nodes[i]] - dist[nodes[p]]
            offer(i, d1[p] + gap, s1[p])
            if s2[p]:
                offer(i, d2[p] + gap, s2[p])
        total = 0
        for v in poles:
            total += d2[where[v]]
            listed[v] = False
        totals.append(total)
    return totals


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    length = [0, 0] + data[n + 1:2 * n]
    lists, at = [], 2 * n
    for _ in range(m):
        k = data[at]
        lists.append(data[at + 1:at + 1 + k])
        at += 1 + k
    print(*backup_cable(n, parent, length, lists), sep="\n")


main()
