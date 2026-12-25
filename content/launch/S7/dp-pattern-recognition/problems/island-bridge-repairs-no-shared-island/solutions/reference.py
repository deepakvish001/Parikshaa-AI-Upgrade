import sys


def best_repairs(n, bridges):
    near = [[] for _ in range(n + 1)]
    for u, v, s in bridges:
        near[u].append((v, s))
        near[v].append((u, s))
    order, parent = [1], [0] * (n + 1)
    for u in order:
        for v, _ in near[u]:
            if v != parent[u]:
                parent[v] = u
                order.append(v)
    free = [0] * (n + 1)
    best = [0] * (n + 1)
    for u in reversed(order):
        gain = 0
        for v, s in near[u]:
            if v != parent[u]:
                free[u] += best[v]
                gain = max(gain, free[v] + s - best[v])
        best[u] = free[u] + gain  # viz: island
    return best[1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(best_repairs(n, [tuple(data[1 + 3 * i:4 + 3 * i]) for i in range(n - 1)]))


main()
