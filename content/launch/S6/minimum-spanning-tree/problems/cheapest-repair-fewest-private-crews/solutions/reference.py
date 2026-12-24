import sys


def find(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def best_plan(n, roads):
    # roads is a list of (u, v, c, t). Return (total, private) or None if impossible.
    parent = list(range(n + 1))
    total = private = 0
    groups = n
    for u, v, c, t in sorted(roads, key=lambda r: (r[2], r[3])):
        a, b = find(parent, u), find(parent, v)
        if a != b:  # viz: road
            parent[a] = b
            total += c
            private += t
            groups -= 1
    return (total, private) if groups == 1 else None


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [tuple(data[i:i + 4]) for i in range(2, 2 + 4 * m, 4)]
    answer = best_plan(n, roads)
    if answer is None:
        print(-1)
    else:
        print(*answer)


main()
