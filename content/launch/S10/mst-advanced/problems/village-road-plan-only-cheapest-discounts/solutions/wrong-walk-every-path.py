import sys


def discount_total(n, m, u, v, w):
    # the first n - 1 roads are the plan. Return the smallest total lowering.
    adj = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        adj[u[i]].append((v[i], i))
        adj[v[i]].append((u[i], i))
    up = [0] * (n + 1)
    depth = [0] * (n + 1)
    cost = [0] * (n + 1)
    order = [1]
    for x in order:
        for y, i in adj[x]:
            if y != up[x]:
                up[y] = x
                depth[y] = depth[x] + 1
                cost[y] = w[i]
                order.append(y)
    limit = [10**9 + 1] * (n + 1)
    for i in range(n - 1, m):
        a, b, price = u[i], v[i], w[i]
        while a != b:
            if depth[a] < depth[b]:
                a, b = b, a
            if price < limit[a]:
                limit[a] = price
            a = up[a]
    return sum(max(0, cost[x] - limit[x] + 1) for x in range(2, n + 1))


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    print(discount_total(n, m, data[2::3], data[3::3], data[4::3]))


main()
