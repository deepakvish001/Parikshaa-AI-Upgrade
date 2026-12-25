import sys
from heapq import heappush, heappop


def earliest_arrival(n, roads):
    # roads is a list of (u, v, w, g, r)
    graph = [[] for _ in range(n + 1)]
    for u, v, w, g, r in roads:
        if w <= g:
            graph[u].append((v, w, g, g + r))
            graph[v].append((u, w, g, g + r))
    best = [-1] * (n + 1)
    best[1] = 0
    queue = [(0, 1)]
    while queue:
        t, u = heappop(queue)
        if t > best[u]:
            continue
        if u == n:
            return t
        for v, w, g, c in graph[u]:
            p = t % c
            start = t if p + w <= g else t + c - p
            arrive = start + w  # viz: road
            if best[v] < 0 or arrive < best[v]:
                best[v] = arrive
                heappush(queue, (arrive, v))
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(earliest_arrival(data[0], [data[2 + 5 * i:7 + 5 * i] for i in range(data[1])]))


main()
