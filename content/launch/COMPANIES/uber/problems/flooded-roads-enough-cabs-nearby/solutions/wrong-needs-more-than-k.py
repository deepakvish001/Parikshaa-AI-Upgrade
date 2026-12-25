import sys


def last_safe(n, drivers, roads, closed, queries):
    # drivers[1..n], roads[i] = (a, b), closed = road numbers (1-based) in flood order, queries = (u, k).
    d = len(closed)
    parent = [0] * (n + 1)
    size = [1] * (n + 1)
    total = [0] + drivers[1:]
    times = [[d] for _ in range(n + 1)]
    sums = [[x] for x in total]
    joined = [0] * (n + 1)

    def join(road, t):
        a, b = roads[road]
        while parent[a]:
            a = parent[a]
        while parent[b]:
            b = parent[b]
        if a == b:
            return
        if size[a] < size[b]:
            a, b = b, a
        parent[b] = a
        size[a] += size[b]
        total[a] += total[b]  # viz: join
        joined[b] = len(sums[a])
        times[a].append(t)
        sums[a].append(total[a])

    flooded = [False] * len(roads)
    for r in closed:
        flooded[r - 1] = True
    for i in range(len(roads)):
        if not flooded[i]:
            join(i, d)
    for t in range(d - 1, -1, -1):
        join(closed[t] - 1, t)
    answers = []
    for u, k in queries:
        start = 0
        result = -1
        while u:
            at = max(start, bisect_right(sums[u], k))
            if at < len(sums[u]):
                result = times[u][at]
                break
            start = joined[u]
            u = parent[u]
        answers.append(result)
    return answers


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m, d, q = next(data), next(data), next(data), next(data)
    drivers = [0] + [next(data) for _ in range(n)]
    roads = [(next(data), next(data)) for _ in range(m)]
    closed = [next(data) for _ in range(d)]
    queries = [(next(data), next(data)) for _ in range(q)]
    print(*last_safe(n, drivers, roads, closed, queries), sep="\n")


from bisect import bisect_left, bisect_right
main()
