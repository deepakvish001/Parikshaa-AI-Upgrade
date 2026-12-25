import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, C = data[:3]
    d = [0] + data[3:3 + n]
    near = [[] for _ in range(n + 1)]
    at = 3 + n
    for _ in range(n - 1):
        u, v = data[at], data[at + 1]
        near[u].append(v)
        near[v].append(u)
        at += 2
    parent = [0] * (n + 1)
    depth = [0] * (n + 1)
    order = [1]
    for x in order:
        for y in near[x]:
            if y != parent[x]:
                parent[y] = x
                depth[y] = depth[x] + 1
                order.append(y)
    for _ in range(q):
        if data[at] == 2:
            d[data[at + 1]] = data[at + 2]
            at += 3
            continue
        u, v, w = data[at + 1:at + 4]
        at += 4
        down = []
        while u != v:
            if depth[u] >= depth[v]:
                w = min(C, max(0, w + d[u]))
                u = parent[u]
            else:
                down.append(v)
                v = parent[v]
        down.append(u)
        for x in reversed(down):
            w = min(C, max(0, w + d[x]))
        print(w)


main()
