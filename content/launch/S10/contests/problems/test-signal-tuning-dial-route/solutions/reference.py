import sys
import heapq


def fastest_signal(n, D, a, b, s, links):
    # links is a list of (u, v, t, c). Return the smallest time, or -1.
    if n == 1:
        return 0
    ids = {}
    at_tower = [[] for _ in range(n + 1)]
    out = []

    def port(u, c):
        key = (u, c)
        if key not in ids:
            ids[key] = len(out)
            out.append([])
            at_tower[u].append((c, ids[key]))
        return ids[key]

    start = port(1, s)
    for u, v, t, c in links:
        x, y = port(u, c), port(v, c)
        out[x].append((y, t))
        out[y].append((x, t))
    tower = [0] * len(out)
    for u in range(1, n + 1):
        ring = sorted(at_tower[u])
        for i, (c, x) in enumerate(ring):
            tower[x] = u
            c2, y = ring[(i + 1) % len(ring)]
            gap = (c2 - c) % D
            if x != y:
                out[x].append((y, a * gap))
                out[y].append((x, b * gap))
    best = [None] * len(out)
    best[start] = 0
    heap = [(0, start)]
    while heap:
        d, x = heapq.heappop(heap)
        if d > best[x]:
            continue
        if tower[x] == n:  # viz: pop
            return d
        for y, w in out[x]:
            if best[y] is None or d + w < best[y]:
                best[y] = d + w
                heapq.heappush(heap, (best[y], y))
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, D, a, b, s = data[:6]
    links = [tuple(data[i:i + 4]) for i in range(6, 6 + 4 * m, 4)]
    print(fastest_signal(n, D, a, b, s, links))


main()
