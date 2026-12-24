import sys


def find(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def total_repair(n, roads):
    # roads is a list of (u, v, c, s). Return the smallest total, or -1.
    parent = list(range(n + 1))
    total, groups = 0, n
    free_roads = []
    for u, v, c, s in roads:
        if not s:
            free_roads.append((c, u, v))
            continue
        total += c
        a, b = find(parent, u), find(parent, v)
        if a != b:
            parent[a] = b
            groups -= 1
    for c, u, v in sorted(free_roads):
        a, b = find(parent, u), find(parent, v)
        if a != b:  # viz: pick
            parent[a] = b
            total += c
            groups -= 1
    return total if groups == 1 else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [tuple(data[i:i + 4]) for i in range(2, 2 + 4 * m, 4)]
    print(total_repair(n, roads))


main()
