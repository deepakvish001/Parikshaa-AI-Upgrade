import sys


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    adj = [[] for _ in range(n + 1)]
    for _ in range(n - 1):
        a, b, c = next(data), next(data), next(data)
        adj[a].append((b, c))
        adj[b].append((a, c))
    order, par, price = [1], [0] * (n + 1), [0] * (n + 1)
    for v in order:
        for u, c in adj[v]:
            if u != par[v]:
                par[u], price[u] = v, c
                order.append(u)
    for _ in range(q):
        x, y = next(data), next(data)
        one, two = [0] * (n + 1), [0] * (n + 1)
        for _ in range(x):
            two[next(data)] = 10**15
        for _ in range(y):
            one[next(data)] = 10**15
        for v in reversed(order[1:]):
            one[par[v]] += min(one[v], two[v] + price[v])
            two[par[v]] += min(two[v], one[v] + price[v])
        print(min(one[1], two[1]))


main()
