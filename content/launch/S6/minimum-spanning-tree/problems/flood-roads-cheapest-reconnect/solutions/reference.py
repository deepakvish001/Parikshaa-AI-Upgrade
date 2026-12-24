import sys


def find(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def min_repair(n, roads):
    # roads is a list of (u, v, c). Return the smallest total cost, or -1.
    parent = list(range(n + 1))
    total, groups = 0, n
    for u, v, c in sorted(roads, key=lambda r: r[2]):
        a, b = find(parent, u), find(parent, v)
        if a != b:  # viz: road
            parent[a] = b
            total += c
            groups -= 1
    return total if groups == 1 else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [tuple(data[i:i + 3]) for i in range(2, 2 + 3 * m, 3)]
    print(min_repair(n, roads))


main()
