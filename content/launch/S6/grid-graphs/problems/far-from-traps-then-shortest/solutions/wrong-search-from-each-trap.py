import sys


def safest_route(rows):
    # rows is a list of n strings of . # S E X. Return (safety, steps).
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
    danger = [total] * total
    for trap in queue:
        away = [-1] * total
        away[trap] = 0
        line = [trap]
        for v in line:
            danger[v] = min(danger[v], away[v])
            for u in around[v]:
                if away[u] < 0:
                    away[u] = away[v] + 1
                    line.append(u)
    start, end = cells.index("S"), cells.index("E")

    def steps_with(need):
        if danger[start] < need:
            return -1
        dist = [-1] * total
        dist[start] = 0
        todo = [start]
        for v in todo:
            if v == end:
                return dist[v]
            for u in around[v]:
                if dist[u] < 0 and danger[u] >= need and cells[u] != "#":
                    dist[u] = dist[v] + 1
                    todo.append(u)
        return -1

    low, high, best = 1, danger[start], (-1, -1)
    while low <= high:
        mid = (low + high) // 2
        steps = steps_with(mid)
        if steps >= 0:
            best = (mid, steps)
            low = mid + 1
        else:
            high = mid - 1
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(*safest_route(data[2:2 + n]))


main()
