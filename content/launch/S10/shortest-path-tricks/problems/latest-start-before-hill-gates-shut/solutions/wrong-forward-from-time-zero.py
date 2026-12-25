import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, deadline = data[:3]
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, length, opens, closes = data[3 + 5 * i:8 + 5 * i]
        near[u].append((v, length, opens, closes))
        near[v].append((u, length, opens, closes))
    best = [10 ** 18] * (n + 1)
    best[1] = 0
    heap = [(0, 1)]
    while heap:
        t, v = heapq.heappop(heap)
        if t > best[v]:
            continue
        for u, length, opens, closes in near[v]:
            arrive = max(t, opens) + length
            if arrive <= closes and arrive < best[u]:
                best[u] = arrive
                heapq.heappush(heap, (arrive, u))
    print(deadline - best[n] if best[n] <= deadline else -1)


import heapq
main()
