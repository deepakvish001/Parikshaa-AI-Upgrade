import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    up = [0, 0] + [next(data) for _ in range(n - 1)]
    water = [0] + [next(data) for _ in range(n)]
    for _ in range(q):
        if next(data) == 1:
            w, x = next(data), next(data)
            water[w] = x
            continue
        u, v = next(data), next(data)
        first = []
        while u:
            first.append(u)
            u = up[u]
        second = []
        while v not in first:
            second.append(v)
            v = up[v]
        route = set(first[:first.index(v) + 1] + second)
        near = set(route)
        for j in range(2, n + 1):
            if j in route:
                near.add(up[j])
            if up[j] in route:
                near.add(j)
        print(sum(water[j] for j in near))


main()
