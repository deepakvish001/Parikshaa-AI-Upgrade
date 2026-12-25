import sys
from heapq import heappop, heappush


def quickest(n, routes):
    # routes is a list of (u, v, c, w). Return the times for islands 2..n.
    near = [[] for _ in range(n + 1)]
    for u, v, c, w in routes:
        near[u].append((v, c, w))
        near[v].append((u, c, w))
    first = [-1] * (n + 1)
    best = [-1] * (n + 1)
    used = [0] * (n + 1)
    heap = [(0, 1, 0)]
    while heap:
        time, x, company = heappop(heap)
        if used[x] == 2 or first[x] == company:
            continue
        if used[x] == 0:
            first[x] = company
            best[x] = time  # viz: reach
        used[x] += 1 if x > 1 else 2
        for y, c, w in near[x]:
            if c != company and used[y] < 2 and first[y] != c:
                heappush(heap, (time + w, y, c))
    return best[2:]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    routes = [tuple(data[2 + 4 * j: 6 + 4 * j]) for j in range(m)]
    print(*quickest(n, routes))


main()
