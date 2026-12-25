import sys


def border_ring(n, u, v, f):
    # Sari i has border colours u[i], v[i] and fabric f[i]. Return the ring (1-based) or [].
    m = len(u)
    by_fabric = [[] for _ in range(m + 40001)]
    for e in range(m):
        by_fabric[f[e]].append(e)
    ends = [[] for _ in range(n + 1)]
    for bucket in by_fabric:
        for e in bucket:
            ends[u[e]].append(2 * e)
            ends[v[e]].append(2 * e + 1)
    parent = list(range(m))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def union(x, y):
        old, new = find(x), find(y)
        if old != new:
            for e in range(m):
                if parent[e] == old:
                    parent[e] = new

    mate = [0] * (2 * m)
    for row in ends:
        if len(row) % 2:
            return []
        half = len(row) // 2
        for k in range(half):
            a, b = row[k], row[k + half]
            if f[a >> 1] == f[b >> 1]:
                return []
            mate[a], mate[b] = b, a
            union(a >> 1, b >> 1)  # viz: pair
    for row in ends:
        if not row:
            continue
        a = row[0]
        for c in row:
            if find(a >> 1) != find(c >> 1):
                b, d = mate[a], mate[c]
                if f[a >> 1] != f[c >> 1] and f[b >> 1] != f[d >> 1]:
                    x, y = c, d
                else:
                    x, y = d, c
                mate[a], mate[x] = x, a
                mate[b], mate[y] = y, b
                union(a >> 1, c >> 1)  # viz: join
    if any(find(e) != find(0) for e in range(m)):
        return []
    order = []
    end = 0
    for _ in range(m):
        order.append((end >> 1) + 1)
        end = mate[end ^ 1]
    return order


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    u = data[2::3]
    v = data[3::3]
    f = data[4::3]
    order = border_ring(n, u, v, f)
    if order:
        print(*order)
    else:
        print(-1)


main()
