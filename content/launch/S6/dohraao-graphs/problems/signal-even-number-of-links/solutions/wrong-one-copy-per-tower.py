import sys


def even_delays(n, links):
    adj = [[] for _ in range(n)]
    for u, v, w in links:
        adj[u - 1].append((v - 1, w))
        adj[v - 1].append((u - 1, w))
    big = 10**18
    best = [big] * (2 * n)
    best[0] = 0
    heap = [(0, 0)]
    while heap:
        d, s = heapq.heappop(heap)
        if d > best[s]:
            continue
        u, odd = s // 2, s % 2  # viz: take
        if best[s ^ 1] < d:
            continue
        for v, w in adj[u]:
            t = 2 * v + 1 - odd
            if d + w < best[t]:
                best[t] = d + w
                heapq.heappush(heap, (d + w, t))
    return [x if x < big else -1 for x in best[0::2]]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    links = [data[2 + 3 * i:5 + 3 * i] for i in range(m)]
    print(*even_delays(n, links))


import heapq

main()
