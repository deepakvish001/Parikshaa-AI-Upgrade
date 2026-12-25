import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    s = [0] + [int(x) for x in data[2:n + 2]]
    into = [[] for _ in range(n + 1)]
    for k in range(m):
        u, v = int(data[n + 2 + 2 * k]), int(data[n + 3 + 2 * k])
        into[v].append(u)
    ok = [False] * (n + 1)
    ok[1] = True
    for v in range(2, n + 1):
        ok[v] = any(ok[u] for u in into[v])
    if not ok[n]:
        print(-1)
        return
    low, high = 0.0, 1e9 + 1
    path = []
    for _ in range(45):
        x = (low + high) / 2
        total = [None] * (n + 1)
        par = [0] * (n + 1)
        total[1] = s[1] - x
        for v in range(2, n + 1):
            for u in into[v]:
                if total[u] is not None and (total[v] is None or total[u] + s[v] - x > total[v]):
                    total[v] = total[u] + s[v] - x
                    par[v] = u
        walk, at = [], n
        while at:
            walk.append(s[at])
            at = par[at]
        if total[n] >= 0:
            low, path = x, walk
        else:
            high = x
            if not path:
                path = walk
    print(sorted(path)[(len(path) - 1) // 2])


main()
