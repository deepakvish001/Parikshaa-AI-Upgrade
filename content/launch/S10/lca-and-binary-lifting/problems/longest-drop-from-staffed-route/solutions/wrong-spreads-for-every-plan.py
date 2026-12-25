import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    parent = [0, 0] + [next(data) for _ in range(n - 1)]
    length = [0, 0] + [next(data) for _ in range(n - 1)]
    near = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        near[i].append((parent[i], length[i]))
        near[parent[i]].append((i, length[i]))
    for _ in range(q):
        a, b = next(data), next(data)
        above = set()
        x = a
        while x:
            above.add(x)
            x = parent[x]
        route = []
        x = b
        while x not in above:
            route.append(x)
            x = parent[x]
        top = x
        route.append(top)
        x = a
        while x != top:
            route.append(x)
            x = parent[x]
        dist = [-1] * (n + 1)
        for p in route:
            dist[p] = 0
        stack = list(route)
        best = 0
        while stack:
            p = stack.pop()
            for other, size in near[p]:
                if dist[other] < 0:
                    dist[other] = dist[p] + size
                    best = max(best, dist[other])
                    stack.append(other)
        print(best)


main()
