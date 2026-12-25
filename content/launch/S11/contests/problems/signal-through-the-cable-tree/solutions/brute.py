import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q, C = next(data), next(data), next(data)
    parent = [0, 0] + [next(data) for _ in range(n - 1)]
    w = [0, 0] + [next(data) for _ in range(n - 1)]
    depth = [0] * (n + 1)
    for i in range(2, n + 1):
        depth[i] = depth[parent[i]] + 1
    for _ in range(q):
        if next(data) == 1:
            i = next(data)
            w[i] = next(data)
            continue
        u, v, x = next(data), next(data), next(data)
        up, down = [], []
        while u != v:
            if depth[u] >= depth[v]:
                up.append(w[u])
                u = parent[u]
            else:
                down.append(w[v])
                v = parent[v]
        for step in up + down[::-1]:
            x = min(x + step, C)
            if x < 0:
                x = -1
                break
        print(x)


main()
