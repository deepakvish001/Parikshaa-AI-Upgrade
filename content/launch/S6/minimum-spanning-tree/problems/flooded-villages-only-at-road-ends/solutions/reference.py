import sys


def find(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def flood_plan(n, flooded, roads):
    # flooded[i] for i = 1..n is 0 or 1; roads is a list of (u, v, c). Return the cost, or -1.
    if n == 1:
        return 0
    dry = n - sum(flooded[1:])
    if dry == 0:
        if n == 2 and roads:
            return min(c for u, v, c in roads)
        return -1
    parent = list(range(n + 1))
    hang = [0] * (n + 1)
    total, groups = 0, dry
    for u, v, c in sorted(roads, key=lambda r: r[2]):
        if flooded[u] != flooded[v]:  # viz: road
            wet = u if flooded[u] else v
            if not hang[wet]:
                hang[wet] = c
        elif not flooded[u]:
            a, b = find(parent, u), find(parent, v)
            if a != b:
                parent[a] = b
                total += c
                groups -= 1
    if groups > 1:
        return -1
    for i in range(1, n + 1):
        if flooded[i]:
            if not hang[i]:
                return -1
            total += hang[i]
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    flooded = [0] + data[2:2 + n]
    roads = [tuple(data[i:i + 3]) for i in range(2 + n, 2 + n + 3 * m, 3)]
    print(flood_plan(n, flooded, roads))


main()
