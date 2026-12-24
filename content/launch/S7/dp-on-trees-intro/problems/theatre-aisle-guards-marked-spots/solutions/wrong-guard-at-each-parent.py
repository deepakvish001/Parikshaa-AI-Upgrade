import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    cost = [0] + data[1:1 + n]
    need = [0] + data[1 + n:1 + 2 * n]
    up = [0, 0] + data[1 + 2 * n:]
    near = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        near[v].append(up[v])
        near[up[v]].append(v)
    watched = [False] * (n + 1)
    total = 0
    for v in range(n, 0, -1):
        if need[v] and not watched[v]:
            g = up[v] if v > 1 else 1
            total += cost[g]
            watched[g] = True
            for u in near[g]:
                watched[u] = True
    print(total)


main()
