import sys


def quickest_trip(n, roads):
    # roads is a list of (u, v, w, t). Return the least minutes or -1.
    out = [[] for _ in range(n + 1)]
    for u, v, w, t in roads:
        out[u].append((v, w, t))
    best = {4: 0}
    heap = [(0, 4)]
    while heap:
        d, state = heapq.heappop(heap)  # viz: pop
        node, used, last = state >> 2, state >> 1 & 1, state & 1
        if node == n:
            return d
        if d > best[state]:
            continue
        for v, w, t in out[node]:
            both = last and t
            if both and used:
                continue
            key = v * 4 + 2 * (used or both) + t
            if d + w < best.get(key & ~2, 1 << 62):
                best[key & ~2] = d + w
                best[key] = d + w
                heapq.heappush(heap, (d + w, key))
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [tuple(data[2 + 4 * i: 6 + 4 * i]) for i in range(m)]
    print(quickest_trip(n, roads))


import heapq

main()
