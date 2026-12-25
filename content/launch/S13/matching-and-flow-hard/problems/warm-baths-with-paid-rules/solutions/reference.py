import sys
from heapq import heappush, heappop


def cheapest_setting(a, u, d, rules):
    # rules: list of (i, j, c, p) with baths numbered from 1. Return the smallest cost.
    n = len(a)
    start, end = n + 1, n + 2
    graph = [[] for _ in range(n + 3)]
    to, room, price = [], [], []

    def join(x, y, cap, cost):
        graph[x].append(len(to))
        to.append(y)
        room.append(cap)
        price.append(cost)
        graph[y].append(len(to))
        to.append(x)
        room.append(0)
        price.append(-cost)

    for i in range(n):
        join(i + 1, 0, u[i], 0)
        join(0, i + 1, d[i], 0)
    total = 0
    extra = [0] * (n + 1)
    for i, j, c, p in rules:
        value = a[i - 1] - a[j - 1] - c
        if value > 0:
            total += value * p
            extra[j] += p
            extra[i] -= p
            join(j, i, p, value)  # taking the flow back loses its value
        else:
            join(i, j, p, -value)
    left = 0
    for x in range(n + 1):
        if extra[x] > 0:
            join(start, x, extra[x], 0)
            left += extra[x]
        elif extra[x] < 0:
            join(x, end, -extra[x], 0)
    far = 1 << 60
    high = [0] * (n + 3)
    while left > 0:
        dist = [far] * (n + 3)
        came = [-1] * (n + 3)
        dist[start] = 0
        heap = [(0, start)]
        while heap:
            far_x, x = heappop(heap)
            if far_x > dist[x]:
                continue
            base = far_x + high[x]
            for e in graph[x]:
                if room[e]:
                    y = to[e]
                    z = base + price[e] - high[y]
                    if z < dist[y]:
                        dist[y] = z
                        came[y] = e
                        heappush(heap, (z, y))
        for x in range(n + 3):
            high[x] += dist[x] if dist[x] < dist[end] else dist[end]
        push = left
        x = end
        while x != start:
            push = min(push, room[came[x]])
            x = to[came[x] ^ 1]
        x = end
        while x != start:
            room[came[x]] -= push
            room[came[x] ^ 1] += push
            x = to[came[x] ^ 1]
        left -= push
        total -= push * (high[end] - high[start])  # viz: path
    return total


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[:2]
    cut = 2 + 3 * n
    a, u, d = data[2:cut:3], data[3:cut:3], data[4:cut:3]
    rules = [tuple(data[cut + 4 * r:cut + 4 * r + 4]) for r in range(m)]
    print(cheapest_setting(a, u, d, rules))


main()
