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
        out[u[j]].append((ids[v[j] * 200000 + g[j]], g[j], t[j]))
        out[v[j]].append((ids[u[j] * 200000 + g[j]], g[j], t[j]))
    best = [float("inf")] * len(place)
    waiting = []
    queued = [False] * len(place)
    for _, node in gears_at[1]:
        best[node] = 0
        waiting.append(node)
        queued[node] = True
    for x in waiting:
        queued[x] = False
        d, now = best[x], gear[x]
        for y, k, w in out[place[x]]:
            nd = d + w + abs(now - k)
            if nd < best[y]:
                best[y] = nd
                if not queued[y]:
                    queued[y] = True
                    waiting.append(y)
    answer = min((best[node] for _, node in gears_at[n]), default=float("inf"))
    return -1 if answer == float("inf") else answer


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    u = [int(x) for x in data[2::4]]
    v = [int(x) for x in data[3::4]]
    g = [int(x) for x in data[4::4]]
    t = [int(x) for x in data[5::4]]
    print(fastest_ride(n, m, u, v, g, t))


main()
