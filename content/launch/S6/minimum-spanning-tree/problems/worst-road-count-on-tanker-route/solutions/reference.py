import sys


def find(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def merge(a, b):
    if a[0] != b[0]:
        return a if a[0] > b[0] else b
    return (a[0], a[1] + b[1])


def route_worst(n, roads, queries):
    # roads: list of (u, v, c) in input order; queries: list of (a, b). Return a list of (cost, count).
    group = list(range(n + 1))
    near = [[] for _ in range(n + 1)]
    for u, v, c in sorted(roads, key=lambda r: r[2]):
        x, y = find(group, u), find(group, v)
        if x != y:
            group[x] = y
            near[u].append((v, c))
            near[v].append((u, c))
    depth = [0] * (n + 1)
    up = [[1] * (n + 1)]
    best = [[(0, 0)] * (n + 1)]
    stack = [(1, 0)]
    while stack:
        at, parent = stack.pop()
        for other, c in near[at]:
            if other != parent:
                depth[other] = depth[at] + 1
                up[0][other] = at
                best[0][other] = (c, 1)
                stack.append((other, at))
    for level in range(1, n.bit_length()):
        hop, value = up[-1], best[-1]
        up.append([hop[h] for h in hop])
        best.append([merge(value[i], value[hop[i]]) for i in range(n + 1)])
    answers = []
    for a, b in queries:
        result = (0, 0)
        if depth[a] < depth[b]:
            a, b = b, a
        gap, level = depth[a] - depth[b], 0
        while gap:
            if gap & 1:
                result = merge(result, best[level][a])
                a = up[level][a]
            gap >>= 1
            level += 1
        if a != b:
            for level in range(len(up) - 1, -1, -1):
                if up[level][a] != up[level][b]:
                    result = merge(result, merge(best[level][a], best[level][b]))
                    a, b = up[level][a], up[level][b]
            result = merge(result, merge(best[0][a], best[0][b]))
        answers.append(result)  # viz: query
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    roads = [tuple(data[i:i + 3]) for i in range(3, 3 + 3 * m, 3)]
    queries = [tuple(data[i:i + 2]) for i in range(3 + 3 * m, 3 + 3 * m + 2 * q, 2)]
    for cost, count in route_worst(n, roads, queries):
        print(cost, count)


main()
