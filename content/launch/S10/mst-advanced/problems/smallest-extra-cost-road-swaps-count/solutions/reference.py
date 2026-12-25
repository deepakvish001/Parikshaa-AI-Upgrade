import sys


def cheapest_swaps(n, m, u, v, w):
    # the first n - 1 roads are the plan. Return (rise, number of swaps).
    def merge(p, q):
        a, ca, b, cb = p
        c, cc, d, cd = q
        if a == c:
            if b == d:
                return (a, ca + cc, b, cb + cd)
            return (a, ca + cc, b, cb) if b > d else (a, ca + cc, d, cd)
        if a < c:
            a, ca, b, cb, c, cc, d, cd = c, cc, d, cd, a, ca, b, cb
        if c > b:
            return (a, ca, c, cc)
        if c == b:
            return (a, ca, b, cb + cc)
        return (a, ca, b, cb)

    adj = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        adj[u[i]].append((v[i], w[i]))
        adj[v[i]].append((u[i], w[i]))
    empty = (0, 0, 0, 0)
    parent = [1] * (n + 1)
    depth = [0] * (n + 1)
    value = [empty] * (n + 1)
    order = [1]
    for x in order:
        for y, price in adj[x]:
            if y != parent[x]:
                parent[y] = x
                depth[y] = depth[x] + 1
                value[y] = (price, 1, 0, 0)
                order.append(y)
    up, best = [parent], [value]
    for k in range(1, 14):
        p, val = up[-1], best[-1]
        up.append([p[p[x]] for x in range(n + 1)])
        best.append([merge(val[x], val[p[x]]) for x in range(n + 1)])
    rise, ways = -1, 0
    for i in range(n - 1, m):
        a, b, price = u[i], v[i], w[i]
        path = empty
        if depth[a] < depth[b]:
            a, b = b, a
        gap = depth[a] - depth[b]
        k = 0
        while gap:
            if gap & 1:
                path = merge(path, best[k][a])
                a = up[k][a]
            gap >>= 1
            k += 1
        if a != b:
            for k in range(13, -1, -1):
                if up[k][a] != up[k][b]:
                    path = merge(path, merge(best[k][a], best[k][b]))
                    a, b = up[k][a], up[k][b]
            path = merge(path, merge(value[a], value[b]))
        top, count, second, more = path  # viz: road
        if top == price:
            top, count = second, more
        if count:
            if rise < 0 or price - top < rise:
                rise, ways = price - top, count
            elif price - top == rise:
                ways += count
    return rise, ways


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    print(*cheapest_swaps(n, m, data[2::3], data[3::3], data[4::3]))


main()
