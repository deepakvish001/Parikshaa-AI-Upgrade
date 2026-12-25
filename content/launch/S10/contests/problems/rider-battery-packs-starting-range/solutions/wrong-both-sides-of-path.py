import sys


def min_ranges(n, b, roads, queries):
    # roads: (u, v, length), queries: (s, t), zones 1..n. Return one answer for each query.
    group = list(range(2 * n))
    parent = list(range(2 * n))
    total = list(b) + [0] * n
    height = [0] * (2 * n)

    def find(x):
        while group[x] != x:
            group[x] = group[group[x]]
            x = group[x]
        return x

    node = n
    for w, u, v in sorted((w, u, v) for u, v, w in roads):
        x, y = find(u - 1), find(v - 1)
        if x != y:
            total[node] = total[x] + total[y]  # viz: merge
            height[node] = w
            group[x] = group[y] = parent[x] = parent[y] = node
            node += 1

    depth = [0] * node
    need = [0] * node
    for x in range(node - 1, -1, -1):
        p = parent[x]
        if p != x:
            depth[x] = depth[p] + 1
            need[x] = max(0, height[p] - total[x])
    up = [parent[:node]]
    most = [need]
    for _ in range(node.bit_length() - 1):
        jump, best = up[-1], most[-1]
        most.append([max(best[x], best[jump[x]]) for x in range(node)])
        up.append([jump[j] for j in jump])

    def ask(s, t):
        if s == t:
            return 0
        if find(s) != find(t):
            return -1
        best = 0
        x, y = s, t
        for k in range(len(up) - 1, -1, -1):
            if depth[x] - (1 << k) >= depth[y]:
                best = max(best, most[k][x])
                x = up[k][x]
            if depth[y] - (1 << k) >= depth[x]:
                best = max(best, most[k][y])
                y = up[k][y]
        for k in range(len(up) - 1, -1, -1):
            if up[k][x] != up[k][y]:
                best = max(best, most[k][x], most[k][y])
                x, y = up[k][x], up[k][y]
        return max(best, need[x], need[y])

    out = []
    for s, t in queries:
        out.append(ask(s - 1, t - 1))  # viz: ask
    return out


def main():
    data = sys.stdin.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    b = [int(v) for v in data[3:3 + n]]
    rest = [int(v) for v in data[3 + n:]]
    roads = [tuple(rest[3 * i:3 * i + 3]) for i in range(m)]
    queries = [tuple(rest[3 * m + 2 * i:3 * m + 2 * i + 2]) for i in range(q)]
    print("\n".join(map(str, min_ranges(n, b, roads, queries))))


main()
