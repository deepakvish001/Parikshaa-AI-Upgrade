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
    jump = list(range(n + 1))

    def find(x):
        while jump[x] != x:
            jump[x] = jump[jump[x]]
            x = jump[x]
        return x

    total = 0
    for i in sorted(range(n - 1, m), key=w.__getitem__):
        a, b, price = find(u[i]), find(v[i]), w[i]
        while a != b:
            if depth[a] < depth[b]:
                a, b = b, a
            total += max(0, cost[a] - price + 1)  # viz: cover
            jump[a] = up[a]
            a = find(a)
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    print(discount_total(n, m, data[2::3], data[3::3], data[4::3]))


main()
