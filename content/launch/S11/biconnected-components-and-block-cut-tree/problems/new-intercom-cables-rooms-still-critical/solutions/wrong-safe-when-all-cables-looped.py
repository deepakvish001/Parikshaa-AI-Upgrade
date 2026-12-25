import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    near = [[] for _ in range(n + 1)]
    for _ in range(n - 1):
        u, v = next(data), next(data)
        near[u].append(v)
        near[v].append(u)
    par, dep = [0] * (n + 1), [0] * (n + 1)
    order = [1]
    for x in order:
        for y in near[x]:
            if y != par[x]:
                par[y], dep[y] = x, dep[x] + 1
                order.append(y)
    bare = [len(a) for a in near]
    degree = bare[:]
    looped = [False] * (n + 1)
    count = sum(1 for x in range(1, n + 1) if degree[x] > 1)
    skip = list(range(n + 1))

    def up(x):
        while skip[x] != x:
            skip[x] = skip[skip[x]]
            x = skip[x]
        return x

    for _ in range(q):
        u, v = up(next(data)), up(next(data))
        while u != v:
            if dep[u] < dep[v]:
                u, v = v, u
            for room in (u, par[u]):
                bare[room] -= 1
                if bare[room] == 0 and degree[room] > 1:
                    count -= 1
            skip[u] = par[u]
            u = up(u)
        print(count)


main()
