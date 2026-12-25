import sys


def least_travel(n, teams, roads):
    g = [[] for _ in range(n + 1)]
    for u, v, t in roads:
        g[u].append((v, t))
        g[v].append((u, t))
    parent = [0] * (n + 1)
    up = [0] * (n + 1)
    order = [1]
    for x in order:
        for y, t in g[x]:
            if y != parent[x]:
                parent[y], up[y] = x, t
                order.append(y)
    side = [0] + list(teams)
    every = sum(teams)
    total = largest = 0
    for x in reversed(order[1:]):
        cost = up[x] * min(side[x], every - side[x])
        total += cost
        largest = max(largest, cost)
        side[parent[x]] += side[x]  # viz: road
    worst = max(range(2, n + 1), key=lambda x: up[x], default=0)
    return total - (up[worst] * min(side[worst], every - side[worst]) if worst else 0)


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    rest = d[n + 1:]
    print(least_travel(n, d[1:n + 1], [rest[i:i + 3] for i in range(0, len(rest), 3)]))


main()
