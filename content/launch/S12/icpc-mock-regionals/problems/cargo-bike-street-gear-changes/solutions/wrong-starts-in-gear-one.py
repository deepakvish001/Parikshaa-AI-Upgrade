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
    best = [float("inf")] * len(place)
    heap = []
    for _, node in gears_at[1]:
        best[node] = gear[node] - 1
        heap.append((best[node], node))
    heapq.heapify(heap)
    while heap:
        d, x = heapq.heappop(heap)
        if d > best[x]:
            continue
        if place[x] == n:
            return d  # viz: arrive
        for y, w in links[x]:
            if d + w < best[y]:
                best[y] = d + w  # viz: better
                heapq.heappush(heap, (d + w, y))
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
