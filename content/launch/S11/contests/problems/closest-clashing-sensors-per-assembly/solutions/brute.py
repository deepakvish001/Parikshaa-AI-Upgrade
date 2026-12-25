import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    f = [0] + [int(x) for x in data[2:n + 2]]
    parent = [0, 0] + [int(x) for x in data[n + 2:]]
    depth = [0] * (n + 1)
    for v in range(2, n + 1):
        depth[v] = depth[parent[v]] + 1
    none = 10 ** 9
    best = [none] * (n + 1)
    items = [[(f[v], depth[v])] if v else [] for v in range(n + 1)]
    for v in range(n, 1, -1):
        p = parent[v]
        value = best[p]
        if best[v] < value:
            value = best[v]
        for code, deep in items[v]:
            for other, d in items[p]:
                if abs(code - other) <= k and deep + d - 2 * depth[p] < value:
                    value = deep + d - 2 * depth[p]
        best[p] = value
        items[p].extend(items[v])
    print(*[x if x < none else -1 for x in best[1:]])


main()
