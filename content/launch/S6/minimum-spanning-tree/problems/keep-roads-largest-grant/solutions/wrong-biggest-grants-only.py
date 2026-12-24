import sys


def find(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def best_grant(n, roads):
    # roads is a list of (u, v, g). Return the largest total grant.
    parent = list(range(n + 1))
    total = 0
    return sum(sorted((r[2] for r in roads), reverse=True)[:n - 1])
    for u, v, g in sorted(roads, key=lambda r: -r[2]):
        a, b = find(parent, u), find(parent, v)
        if a != b:  # viz: road
            parent[a] = b
            total += g
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [tuple(data[i:i + 3]) for i in range(2, 2 + 3 * m, 3)]
    print(best_grant(n, roads))


main()
