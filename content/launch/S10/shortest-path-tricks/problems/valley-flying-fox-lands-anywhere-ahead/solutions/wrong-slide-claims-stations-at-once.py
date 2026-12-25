import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    walk, cost, low, high = ([0] + data[1 + k::4] for k in range(4))
    best = [10 ** 18] * (n + 1)
    fixed = [False] * (n + 1)
    best[1] = 0
    skip = list(range(n + 2))

    def find(x):
        while skip[x] != x:
            skip[x] = skip[skip[x]]
            x = skip[x]
        return x

    heap = [(0, 1)]
    while heap:
        t, v = heapq.heappop(heap)
        if t > best[v] or fixed[v]:
            continue
        fixed[v] = True
        for u, step in ((v + 1, walk[v]), (v - 1, walk[v - 1] if v > 1 else -1)):
            if step >= 0 and t + step < best[u]:
                best[u] = t + step
                heapq.heappush(heap, (best[u], u))
        j = find(low[v])
        while j <= high[v]:
            if t + cost[v] < best[j]:
                best[j] = t + cost[v]
                heapq.heappush(heap, (best[j], j))
            skip[j] = j + 1
            j = find(j + 1)
    print(*[-1 if x == 10 ** 18 else x for x in best[1:]])


import heapq
main()
