import sys


def quickest_cart(n, roads):
    # roads holds (u, v, len, a, b). Return the fewest seconds, or -1.
    if n == 1:
        return 0
    full = 360000
    ends = 2 * len(roads)
    at = [[] for _ in range(n + 1)]
    where = []
    for i, (u, v, length, a, b) in enumerate(roads):
        for x, side in ((u, a), (v, b)):
            end = len(where)
            where.append(x)
            at[x].append((side, 1, end))
            at[x].append(((side + full // 2) % full, 0, ends + end))
    near = [[] for _ in range(2 * ends)]
    for ring in at:
        ring.sort()
        for i in range(len(ring)):
            here, after = ring[i], ring[(i + 1) % len(ring)]
            near[here[2]].append((after[2], (after[0] - here[0]) % full))
            near[after[2]].append((here[2], (after[0] - here[0]) % full))
    dist = [float("inf")] * (2 * ends)
    heap = []
    for point in at[1]:
        dist[point[2]] = 0
        heap.append((0, point[2]))
    heapq.heapify(heap)
    while heap:
        d, x = heapq.heappop(heap)
        if d > dist[x]:
            continue
        if x >= ends and where[x - ends] == n:
            return d
        steps = list(near[x])
        if x < ends:
            take = d + roads[x // 2][2]  # viz: road
            steps.append((ends + (x ^ 1), take - d))
        for y, cost in steps:
            if d + cost < dist[y]:
                dist[y] = d + cost
                heapq.heappush(heap, (d + cost, y))
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    roads = [tuple(data[2 + 5 * i:7 + 5 * i]) for i in range(m)]
    print(quickest_cart(n, roads))


import heapq
main()
