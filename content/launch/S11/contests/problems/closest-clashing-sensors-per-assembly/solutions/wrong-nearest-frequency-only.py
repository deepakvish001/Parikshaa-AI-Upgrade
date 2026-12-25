import sys


def main():
    from bisect import bisect_left, insort
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    f = [0] + [int(x) for x in data[2:n + 2]]
    parent = [0, 0] + [int(x) for x in data[n + 2:]]
    depth = [0] * (n + 1)
    for v in range(2, n + 1):
        depth[v] = depth[parent[v]] + 1
    none = 10 ** 9
    best = [none] * (n + 1)
    low = [{f[v]: depth[v]} if v else {} for v in range(n + 1)]
    keys = [[f[v]] for v in range(n + 1)]
    for v in range(n, 1, -1):
        p = parent[v]
        value = min(best[p], best[v])
        if len(low[p]) < len(low[v]):
            low[p], low[v] = low[v], low[p]
            keys[p], keys[v] = keys[v], keys[p]
        for code, deep in low[v].items():
            i = bisect_left(keys[p], code)
            for j in (i - 1, i):
                if 0 <= j < len(keys[p]) and abs(keys[p][j] - code) <= k:
                    value = min(value, deep + low[p][keys[p][j]] - 2 * depth[p])
        for code, deep in low[v].items():
            if code not in low[p]:
                insort(keys[p], code)
                low[p][code] = deep
            else:
                low[p][code] = min(low[p][code], deep)
        best[p] = value
    print(*[x if x < none else -1 for x in best[1:]])


main()
