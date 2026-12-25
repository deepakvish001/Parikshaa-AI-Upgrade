import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m, d, q = next(data), next(data), next(data), next(data)
    drivers = [0] + [next(data) for _ in range(n)]
    roads = [(next(data), next(data)) for _ in range(m)]
    closed = [next(data) - 1 for _ in range(d)]
    flooded = [False] * m
    for r in closed:
        flooded[r] = True
    open_roads = [roads[i] for i in range(m) if not flooded[i]]
    for _ in range(q):
        u, k = next(data), next(data)
        parent = list(range(n + 1))
        total = drivers[:]

        def find(x):
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        def join(a, b):
            a, b = find(a), find(b)
            if a != b:
                parent[b] = a
                total[a] += total[b]

        for a, b in open_roads:
            join(a, b)
        answer = d if total[find(u)] >= k else -1
        t = d - 1
        while answer < 0 and t >= 0:
            join(*roads[closed[t]])
            if total[find(u)] >= k:
                answer = t
            t -= 1
        print(answer)


main()
