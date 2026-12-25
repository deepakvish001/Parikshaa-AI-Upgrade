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
    seen = [False] * (n + 1)
    heap = [(0, 1, 0)]
    while heap:
        d, x, level = heapq.heappop(heap)
        if x == n:
            print(d)
            return
        if seen[x]:
            continue
        seen[x] = True
        for y, f, w in g[x]:
            heapq.heappush(heap, (d + max(0, f - level) + w, y, f))
    print(-1)


main()
