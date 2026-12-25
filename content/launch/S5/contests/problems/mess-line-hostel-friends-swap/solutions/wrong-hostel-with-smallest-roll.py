import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    groups = {}
    for i in range(n):
        groups.setdefault(data[1 + i], []).append(data[1 + n + i])
    order = []
    for g in groups.values():
        low = [0] * len(g)
        best = 10**10
        for i in range(len(g) - 1, -1, -1):
            best = min(best, g[i])
            low[i] = best
        order.extend((low[i], i, g[i]) for i in range(len(g)))
    print(*[x[2] for x in sorted(order, key=lambda t: (t[0], t[1]))][::1])


main()
