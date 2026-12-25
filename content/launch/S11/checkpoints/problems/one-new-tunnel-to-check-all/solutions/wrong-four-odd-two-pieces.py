import sys


def count_new_tunnels(n, a, b):
    parent = list(range(n + 1))
    degree = [0] * (n + 1)
    for x, y in zip(a, b):
        degree[x] += 1
        degree[y] += 1
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        while parent[y] != y:
            parent[y] = parent[parent[y]]
            y = parent[y]
        if x != y:
            parent[x] = y  # viz: join
    size = {}
    for v in range(1, n + 1):
        if degree[v] == 0:
            continue
        r = v
        while parent[r] != r:
            parent[r] = parent[parent[r]]
            r = parent[r]
        size[r] = size.get(r, 0) + 1
    odd = sum(d % 2 for d in degree)
    pieces = len(size)
    every = n * (n - 1) // 2
    if pieces == 0:
        return every
    if pieces > 2 or odd > 4:
        return 0
    if pieces == 1:
        busy = sum(size.values())
        idle = n - busy
        touching = every - idle * (idle - 1) // 2
        if odd == 0:
            return touching
        if odd == 2:
            even = n - odd
            return touching - (even * (even - 1) // 2 - idle * (idle - 1) // 2)
        return odd * (odd - 1) // 2
    groups = {r: [0, 0] for r in size}
    for v in range(1, n + 1):
        if degree[v]:
            r = v
            while parent[r] != r:
                r = parent[r]
            groups[r][degree[v] % 2] += 1
    (even1, odd1), (even2, odd2) = groups.values()
    if odd == 0:
        return (even1 + odd1) * (even2 + odd2)
    if odd == 2:
        return (even1 + odd1) * (even2 + odd2) - even1 * even2
    return odd * (odd - 1) // 2 if odd1 * odd2 == 0 else odd1 * odd2


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[2::2]]
    b = [int(x) for x in data[3::2]]
    print(count_new_tunnels(n, a, b))


main()
