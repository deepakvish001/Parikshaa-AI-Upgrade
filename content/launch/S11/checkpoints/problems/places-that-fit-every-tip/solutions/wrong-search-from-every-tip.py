import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, k = next(data), next(data)
    near = [[] for _ in range(n + 1)]
    for _ in range(n - 1):
        x, y = next(data), next(data)
        near[x].append(y)
        near[y].append(x)
    fits = [True] * (n + 1)
    for _ in range(k):
        v, d = next(data), next(data)
        dist = [-1] * (n + 1)
        dist[v] = 0
        queue = [v]
        for x in queue:
            for y in near[x]:
                if dist[y] < 0:
                    dist[y] = dist[x] + 1
                    queue.append(y)
        for x in range(1, n + 1):
            if dist[x] != d:
                fits[x] = False
    good = [x for x in range(1, n + 1) if fits[x]]
    print(len(good), good[0] if good else 0)


main()
