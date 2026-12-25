import sys
from heapq import heapify, heappop, heappush


def most_camels(n, parent, cap, m, start, stop, size):
    # parent[v] for v = 2..n, cap[v] for v = 1..n; start, stop, size have m entries.
    depth = [0] * (n + 1)
    for v in range(2, n + 1):
        depth[v] = depth[parent[v]] + 1
    heaps = [[] for _ in range(n + 1)]
    ending = [[] for _ in range(n + 1)]
    count = [0] * (n + 1)
    alive = size[:]
    for i in range(m):
        heaps[start[i]].append((depth[stop[i]] - depth[start[i]], i))
        ending[stop[i]].append(i)
        count[start[i]] += size[i]
    for h in heaps:
        heapify(h)
    for v in range(n, 0, -1):
        over = count[v] - cap[v]  # viz: visit
        h = heaps[v]
        while over > 0:
            i = h[0][1]
            if depth[stop[i]] > depth[v]:
                heappop(h)
                continue
            home = min(over, alive[i])
            alive[i] -= home
            over -= home
            if alive[i] == 0:
                heappop(h)
        if v == 1:
            break
        p = parent[v]
        count[p] += min(count[v], cap[v]) - sum(alive[i] for i in ending[v])
        if len(h) > len(heaps[p]):
            h, heaps[p] = heaps[p], h
        big = heaps[p]
        for x in h:
            heappush(big, x)
        heaps[v] = []
    return sum(alive)


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    cap = [0] + data[n + 1:2 * n + 1]
    trips = data[2 * n + 1:]
    print(most_camels(n, parent, cap, m, trips[0::3], trips[1::3], trips[2::3]))


main()
