import sys
import heapq


def fastest_trip(n, roads):
    # roads is a list of (u, v, f, w). Return the smallest minutes, or -1.
    levels = [set() for _ in range(n + 1)]
    levels[1].add(0)
    for u, v, f, w in roads:
        levels[u].add(f)
        levels[v].add(f)
    ident = {}
    edges = []
    owner = []
    for place in range(1, n + 1):
        below = None
        for level in sorted(levels[place]):
            node = len(owner)
            ident[(place, level)] = node
            owner.append(place)
            edges.append([])
            if below is not None:
                edges[node - 1].append((node, level - below))
                edges[node].append((node - 1, 0))
            below = level
    for u, v, f, w in roads:
        a, b = ident[(u, f)], ident[(v, f)]
        edges[a].append((b, w))
        edges[b].append((a, w))
    if n == 1:
        return 0
    dist = [-1] * len(owner)
    heap = []
    for node in range(len(owner)):
        if owner[node] == 1:
            dist[node] = 0
            heap.append((0, node))
    heapq.heapify(heap)
    while heap:
        d, x = heapq.heappop(heap)  # viz: pop
        if d > dist[x]:
            continue
        if owner[x] == n:
            return d
        for y, cost in edges[x]:
            if dist[y] < 0 or d + cost < dist[y]:
                dist[y] = d + cost
                heapq.heappush(heap, (d + cost, y))
    return -1


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    roads = [tuple(int(x) for x in data[2 + 4 * k:6 + 4 * k]) for k in range(m)]
    print(fastest_trip(n, roads))


main()
