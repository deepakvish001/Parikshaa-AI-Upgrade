import sys


def earliest_arrival(n, start, goal, begin, rooms, vans):
    # rooms[v] = (s, o, c); vans[i] = (f, p, r, route, drive), offices counted from 0. Return the minute or -1.
    def finish(v, t):
        s, o, c = rooms[v]
        if s == 0:
            return t
        width = c - o
        target = t // 1440 * width + min(max(t % 1440 - o, 0), width) + s
        days = (target - 1) // width
        return days * 1440 + o + target - days * width

    stops, legs = [], []
    boards = [[] for _ in range(n)]
    for f, p, r, route, drive in vans:
        offset = 0
        for x, v in enumerate(route):
            last = x == len(route) - 1
            if not last:
                boards[v].append((len(stops), f + offset, p, r))
                offset += drive[x]
            stops.append(v)
            legs.append(0 if last else drive[x])
    dist = [-1] * (n + len(stops))
    heap = []

    def relax(node, t):
        if dist[node] < 0 or t < dist[node]:
            dist[node] = t
            heappush(heap, (t, node))

    relax(start, begin)
    while heap:
        t, node = heappop(heap)  # viz: pop
        if t != dist[node]:
            continue
        if node == goal:
            return t
        if node < n:
            ready = finish(node, t)
            for e, first, p, r in boards[node]:
                j = 0
                while j < r and first + j * p < ready:
                    j += 1
                if j < r:
                    relax(n + e + 1, first + j * p + legs[e])
        else:
            e = node - n
            relax(stops[e], t)
            if legs[e]:
                relax(node + 1, t + legs[e])
    return -1


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m, start, goal, begin = [next(data) for _ in range(5)]
    rooms = [(next(data), next(data), next(data)) for _ in range(n)]
    vans = []
    for _ in range(m):
        k, f, p, r = [next(data) for _ in range(4)]
        route = [next(data) - 1 for _ in range(k)]
        drive = [next(data) for _ in range(k - 1)]
        vans.append((f, p, r, route, drive))
    print(earliest_arrival(n, start - 1, goal - 1, begin, rooms, vans))


from heapq import heappop, heappush

main()
