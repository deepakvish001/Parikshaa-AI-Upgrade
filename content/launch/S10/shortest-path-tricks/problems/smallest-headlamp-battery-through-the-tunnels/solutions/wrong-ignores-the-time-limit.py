import sys


def smallest_battery(n, rooms, tunnels, limit):
    # rooms lists the charging junctions, tunnels holds (u, v, len). Return the smallest B, or -1.
    near = [[] for _ in range(n + 1)]
    for u, v, w in tunnels:
        near[u].append((v, w))
        near[v].append((u, w))
    stops = list(dict.fromkeys([1, n] + rooms))
    goal = stops.index(n)
    count = len(stops)

    def table():
        rows = []
        for start in stops:
            dist = [limit + 1] * (n + 1)
            dist[start] = 0
            heap = [(0, start)]
            while heap:
                d, x = heapq.heappop(heap)
                if d > dist[x]:
                    continue
                for y, w in near[x]:
                    if d + w < dist[y]:
                        dist[y] = d + w
                        heapq.heappush(heap, (d + w, y))
            rows.append([dist[t] for t in stops])  # viz: row
        return rows

    rows = table()

    def reaches(battery):
        seen, stack = {0}, [0]
        while stack:
            x = stack.pop()
            for y in range(count):
                if y not in seen and rows[x][y] <= battery:
                    seen.add(y)
                    stack.append(y)
        return goal in seen and rows[0][goal] <= limit
        best = [limit + 1] * count
        best[0] = 0
        left = set(range(count))
        while left:
            x = min(left, key=best.__getitem__)
            if best[x] > limit:
                return False
            if x == goal:
                return True
            left.remove(x)
            for y in left:
                step = rows[x][y]
                if step <= battery and best[x] + step < best[y]:
                    best[y] = best[x] + step
        return False

    values = sorted({d for row in rows for d in row if d <= limit})
    if not reaches(values[-1]):
        return -1
    lo, hi = 0, len(values) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if reaches(values[mid]):  # viz: try
            hi = mid
        else:
            lo = mid + 1
    return values[lo]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, limit, k = data[:4]
    rooms = data[4:4 + k]
    tunnels = [tuple(data[i:i + 3]) for i in range(4 + k, 4 + k + 3 * m, 3)]
    print(smallest_battery(n, rooms, tunnels, limit))


import heapq
main()
