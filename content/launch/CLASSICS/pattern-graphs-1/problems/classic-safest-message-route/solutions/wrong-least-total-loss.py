import sys


def main():
    data = sys.stdin.read().split()
    n, m, s, t = (int(x) for x in data[:4])
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, p = (int(x) for x in data[4 + 3 * i:7 + 3 * i])
        if p:
            near[u].append((v, p))
            near[v].append((u, p))
    loss = [10**18] * (n + 1)
    chance = [0.0] * (n + 1)
    loss[s], chance[s] = 0, 1.0
    heap = [(0, s)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > loss[u]:
            continue
        for v, p in near[u]:
            if d + 100 - p < loss[v]:
                loss[v] = d + 100 - p
                chance[v] = chance[u] * p / 100
                heapq.heappush(heap, (loss[v], v))
    print("%.9f" % chance[t])


import heapq

main()
