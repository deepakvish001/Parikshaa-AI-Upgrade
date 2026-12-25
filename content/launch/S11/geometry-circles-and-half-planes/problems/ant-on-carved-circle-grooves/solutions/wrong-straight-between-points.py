import sys
from heapq import heappop, heappush
from math import atan2, pi, sqrt


def shortest_walk(grooves):
    # grooves is a list of (x, y, r). Return the length, or -1.
    n = len(grooves)
    if n == 1:
        return 0.0
    on = [[] for _ in range(n)]
    on[0].append((0.0, 0))
    on[n - 1].append((0.0, 1))
    nodes = 2
    for i in range(n):
        x, y, r = grooves[i]
        for j in range(i + 1, n):
            u, v, s = grooves[j]
            dx, dy = u - x, v - y
            dd = dx * dx + dy * dy
            if not (r - s) ** 2 <= dd <= (r + s) ** 2 or dd == 0:
                continue
            along = dd + r * r - s * s
            height = sqrt(4 * dd * r * r - along * along)
            for side in (height, -height):
                # the point seen from the first centre, scaled by 2 * dd
                px = along * dx - side * dy
                py = along * dy + side * dx
                on[i].append((atan2(py, px), nodes))
                on[j].append((atan2(py - 2 * dd * dy, px - 2 * dd * dx), nodes))
                nodes += 1
    edges = [[] for _ in range(nodes)]
    for i in range(n):
        ring = sorted(on[i])
        for k in range(len(ring)):
            a, p = ring[k - 1]
            b, q = ring[k]
            turn = (b - a) % (2 * pi)
            w = 2 * grooves[i][2] * abs(sqrt((1 - __import__("math").cos(turn)) / 2))
            edges[p].append((q, w))
            edges[q].append((p, w))
    dist = [float("inf")] * nodes
    dist[0] = 0.0
    heap = [(0.0, 0)]
    while heap:
        d, p = heappop(heap)  # viz: pop
        if p == 1:
            return d
        if d > dist[p]:
            continue
        for q, w in edges[p]:
            if d + w < dist[q]:
                dist[q] = d + w
                heappush(heap, (d + w, q))
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    grooves = [tuple(data[1 + 3 * i:4 + 3 * i]) for i in range(data[0])]
    answer = shortest_walk(grooves)
    print("-1" if answer < 0 else "%.9f" % answer)


main()
