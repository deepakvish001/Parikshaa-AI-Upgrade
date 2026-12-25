import sys


def dist(n, roads, a, b):
    d = [10**9] * (n + 1)
    d[a] = 0
    changed = True
    while changed:
        changed = False
        for x, y in roads:
            for u, v in ((x, y), (y, x)):
                if d[u] + 1 < d[v]:
                    d[v] = d[u] + 1
                    changed = True
    return d[b]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s, h = data[:4]
    roads = [(data[4 + 2 * i], data[5 + 2 * i]) for i in range(m)]
    total = dist(n, roads, 1, s) + dist(n, roads, s, h)
    print(total if total < 10**9 else -1)


main()
