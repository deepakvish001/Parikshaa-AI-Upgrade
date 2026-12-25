import sys


def min_fuel(n, channels):
    # channels is a list of (u, v, w). Return the smallest total fuel.
    near = [[] for _ in range(n + 1)]
    for u, v, w in channels:
        near[u].append((v, w))
        near[v].append((u, w))
    parent = [0] * (n + 1)
    order = [1]
    for x in order:
        for y, _ in near[x]:
            if y != parent[x]:
                parent[y] = x
                order.append(y)
    big = 10**18
    done = [0] * (n + 1)
    open_cost = [0] * (n + 1)
    for x in reversed(order):
        total = loose = 0
        extra = big
        for y, w in near[x]:
            if y == parent[x]:
                continue
            skip = done[y]
            take = w + min(done[y], open_cost[y])
            total += min(skip, take)
            extra = min(extra, take - skip)
            loose += skip
        done[x] = total + max(extra, 0)  # viz: up
        open_cost[x] = loose
    seen = set()
    total = 0
    weight = {}
    for u, v, w in channels:
        weight[(u, v)] = weight[(v, u)] = w
    for x in reversed(order):
        if x not in seen:
            p = parent[x] or order[1]
            total += weight[(x, p)]
            seen.update((x, p))
    return 2 * total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    channels = [tuple(data[1 + 3 * i: 4 + 3 * i]) for i in range(n - 1)]
    print(min_fuel(n, channels))


main()
