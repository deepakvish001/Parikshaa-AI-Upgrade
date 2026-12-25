import sys
import heapq


def fastest_ride(n, m, u, v, g, t):
    # Street j joins u[j] and v[j], needs gear g[j] and takes t[j] seconds.
    ids = {}
    place = []
    gear = []
    gears_at = [[] for _ in range(n + 1)]
    links = []
    for j in range(m):
        ends = []
        for x in (u[j], v[j]):
            key = x * 200000 + g[j]
            node = ids.get(key)
            if node is None:
                node = len(place)
                ids[key] = node
                place.append(x)
                gear.append(g[j])
                links.append([])
                gears_at[x].append((g[j], node))
            ends.append(node)
        a, b = ends
        links[a].append((b, t[j]))
        links[b].append((a, t[j]))
    for row in gears_at:
        row.sort()
        for (g1, a), (g2, b) in zip(row, row[1:]):
            links[a].append((b, g2 - g1))
            links[b].append((a, g2 - g1))
    out = [[] for _ in range(n + 1)]
    for j in range(m):
        out[u[j]].append((v[j], g[j], t[j]))
        out[v[j]].append((u[j], g[j], t[j]))
    best = [float("inf")] * (n + 1)
    best[1] = 0
    heap = [(0, 1, 0)]
    while heap:
        d, x, now = heapq.heappop(heap)
        if d > best[x]:
            continue
        if x == n:
            return d
        for y, k, w in out[x]:
            nd = d + w + (abs(now - k) if now else 0)
            if nd < best[y]:
                best[y] = nd
                heapq.heappush(heap, (nd, y, k))
    return -1


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    u = [int(x) for x in data[2::4]]
    v = [int(x) for x in data[3::4]]
    g = [int(x) for x in data[4::4]]
    t = [int(x) for x in data[5::4]]
    print(fastest_ride(n, m, u, v, g, t))


main()
