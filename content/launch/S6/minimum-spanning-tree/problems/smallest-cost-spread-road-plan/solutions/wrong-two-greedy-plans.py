import sys


def find(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


def plan(n, ordered):
    parent = list(range(n + 1))
    used = []
    for c, u, v in ordered:
        a, b = find(parent, u), find(parent, v)
        if a != b:
            parent[a] = b
            used.append(c)
    if len(used) != n - 1:
        return None
    return (max(used) - min(used), sum(used)) if used else (0, 0)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    ordered = sorted((data[i + 2], data[i], data[i + 1]) for i in range(2, 2 + 3 * m, 3))
    cheap = plan(n, ordered)
    if cheap is None:
        print(-1)
    else:
        print(*min(cheap, plan(n, ordered[::-1])))


main()
