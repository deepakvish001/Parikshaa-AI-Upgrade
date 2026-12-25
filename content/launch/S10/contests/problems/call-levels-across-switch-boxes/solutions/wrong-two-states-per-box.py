import sys


def cheapest_call(n, cables):
    # cables: tuples (u, v, w, g). Return the smallest total units from box 1 to box n, or -1.
    if n == 1:
        return 0
    big = 1 << 30
    keys = sorted({x * big + g for u, v, w, g in cables for x in (u, v)})
    at = {key: i for i, key in enumerate(keys)}
    k = len(keys)
    near = [[] for _ in range(k)]
    for u, v, w, g in cables:
        a, b = at[u * big + g], at[v * big + g]
        near[a].append((b, w))
        near[b].append((a, w))
    for i in range(k - 1):
        if keys[i] >> 30 == keys[i + 1] >> 30:
            near[i].append((i + 1, keys[i + 1] - keys[i]))
            near[i + 1].append((i, 0))
    if k == 0 or keys[0] >> 30 != 1:
        return -1
    dist = [-1] * k
    used = {}
    heap = [(keys[0] - big, 0)]
    while heap:
        d, s = heapq.heappop(heap)
        if dist[s] >= 0 or used.get(keys[s] >> 30, 0) >= 2:
            continue
        used[keys[s] >> 30] = used.get(keys[s] >> 30, 0) + 1
        dist[s] = d  # viz: pop
        if keys[s] >> 30 == n:
            return d
        for t, cost in near[s]:
            if dist[t] < 0:
                heapq.heappush(heap, (d + cost, t))
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    cables = [tuple(data[2 + 4 * i:6 + 4 * i]) for i in range(m)]
    print(cheapest_call(n, cables))


import heapq

main()
