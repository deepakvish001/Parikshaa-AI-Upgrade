import heapq
import sys


def safest_route(rows):
    # One search that keeps a single best label (safety, steps) for every square.
    n, m = len(rows), len(rows[0])
    cells = "".join(rows)
    total = n * m
    around = []
    for v in range(total):
        r, c = divmod(v, m)
        near = []
        if r > 0:
            near.append(v - m)
        if r + 1 < n:
            near.append(v + m)
        if c > 0:
            near.append(v - 1)
        if c + 1 < m:
            near.append(v + 1)
        around.append(near)
    danger = [-1] * total
    queue = [v for v in range(total) if cells[v] == "X"]
    for v in queue:
        danger[v] = 0
    for v in queue:
        for u in around[v]:
            if danger[u] < 0:
                danger[u] = danger[v] + 1
                queue.append(u)
    start, end = cells.index("S"), cells.index("E")
    best = [None] * total
    best[start] = (-danger[start], 0)
    heap = [(-danger[start], 0, start)]
    while heap:
        low, steps, v = heapq.heappop(heap)
        if (low, steps) != best[v]:
            continue
        if v == end:
            return -low, steps
        for u in around[v]:
            if cells[u] in "#X":
                continue
            label = (-min(-low, danger[u]), steps + 1)
            if best[u] is None or label < best[u]:
                best[u] = label
                heapq.heappush(heap, label + (u,))
    return -1, -1


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(*safest_route(data[2:2 + n]))


main()
