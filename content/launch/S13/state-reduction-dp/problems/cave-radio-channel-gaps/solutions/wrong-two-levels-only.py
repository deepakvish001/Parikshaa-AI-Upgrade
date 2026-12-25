import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    power = [0] + data[1:n + 1]
    near = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        u, v, gap = data[n + 1 + 3 * i:n + 4 + 3 * i]
        near[u].append((v, gap))
        near[v].append((u, gap))
    up = [0] * (n + 1)
    order = [1]
    for v in order:
        for u, _ in near[v]:
            if u != up[v]:
                up[u] = v
                order.append(u)
    low = power[:]
    high = [power[v] * (1 + max([g for _, g in near[v]], default=0)) for v in range(n + 1)]
    for v in reversed(order[1:]):
        low[up[v]] += high[v]
        high[up[v]] += low[v]
    print(min(low[1], high[1]))


main()
