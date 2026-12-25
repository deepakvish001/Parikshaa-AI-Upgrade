import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    u, v, w = data[2::3], data[3::3], data[4::3]
    adj = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        adj[u[i]].append((v[i], w[i]))
        adj[v[i]].append((u[i], w[i]))
    parent = [1] * (n + 1)
    depth = [0] * (n + 1)
    cost = [0] * (n + 1)
    order = [1]
    for x in order:
        for y, price in adj[x]:
            if y != parent[x]:
                parent[y] = x
                depth[y] = depth[x] + 1
                cost[y] = price
                order.append(y)
    rise, ways = -1, 0
    for i in range(n - 1, m):
        a, b, price = u[i], v[i], w[i]
        top, count = 0, 0
        while a != b:
            if depth[a] < depth[b]:
                a, b = b, a
            c = cost[a]
            if c < price:
                if c > top:
                    top, count = c, 1
                elif c == top:
                    count += 1
            a = parent[a]
        if count:
            if rise < 0 or price - top < rise:
                rise, ways = price - top, count
            elif price - top == rise:
                ways += count
    print(rise, ways)


main()
