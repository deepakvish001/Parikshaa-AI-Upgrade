import sys
import heapq


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    g = [[] for _ in range(n + 1)]
    for k in range(m):
        u, v, f, w = data[2 + 4 * k:6 + 4 * k]
        g[u].append((v, f, w))
        g[v].append((u, f, w))
    best = {(1, 0): 0}
    heap = [(0, 1, 0)]
    while heap:
        d, x, level = heapq.heappop(heap)
        if x == n:
            print(d)
            return
        if d > best[(x, level)]:
            continue
        for y, f, w in g[x]:
            t = d + max(0, f - level) + w
            if t < best.get((y, f), t + 1):
                best[(y, f)] = t
                heapq.heappush(heap, (t, y, f))
    print(-1)


main()
