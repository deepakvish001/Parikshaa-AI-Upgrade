import sys


def reopen_station(n, w, is_open, links):
    # w and is_open are 1-indexed; links is a list of (u, v). Return (station, value).
    near = [[] for _ in range(n + 1)]
    for u, v in links:
        near[u].append(v)
        near[v].append(u)
    zone = [0] * (n + 1)
    value = [0]
    best = 0
    for s in range(1, n + 1):
        if not is_open[s] or zone[s]:
            continue
        number = len(value)
        zone[s] = number
        todo = [s]
        total = 0
        while todo:
            a = todo.pop()
            total += w[a]  # viz: visit
            for b in near[a]:
                if is_open[b] and not zone[b]:
                    zone[b] = number
                    todo.append(b)
        value.append(total)
        best = max(best, total)
    station = 0
    today, best = best, -1
    used = [0] * len(value)
    for c in range(1, n + 1):
        if is_open[c]:
            continue
        total = w[c]
        for b in near[c]:
            z = zone[b]
            if z and used[z] != c:
                used[z] = c
                total += value[z]
        if total > best:  # viz: try
            best, station = total, c
    return station, max(best, today)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    w = [0] + data[2:2 + n]
    is_open = [0] + data[2 + n:2 + 2 * n]
    start = 2 + 2 * n
    links = [(data[start + 2 * i], data[start + 2 * i + 1]) for i in range(m)]
    print(*reopen_station(n, w, is_open, links))


main()
