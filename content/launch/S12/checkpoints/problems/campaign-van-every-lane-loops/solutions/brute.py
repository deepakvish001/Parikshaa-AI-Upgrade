import sys
import heapq


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, w = data[2 + 3 * i: 5 + 3 * i]
        near[u].append((v, w, 1 << i))
        near[v].append((u, w, 1 << i))
    full = (1 << m) - 1
    best = {(v, 0): 0 for v in range(1, n + 1)}
    heap = [(0, v, 0) for v in range(1, n + 1)]
    while heap:
        cost, v, done = heapq.heappop(heap)
        if done == full:
            print(cost)
            return
        if cost > best[(v, done)]:
            continue
        for u, w, bit in near[v]:
            key = (u, done | bit)
            if cost + w < best.get(key, 1 << 60):
                best[key] = cost + w
                heapq.heappush(heap, (cost + w, u, done | bit))


main()
