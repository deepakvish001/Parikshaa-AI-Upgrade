import sys
import heapq


def main():
    data = sys.stdin.read().split()
    n, m, s = int(data[0]), int(data[1]), int(data[2])
    graph = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, w, c = (int(x) for x in data[3 + 4 * i: 7 + 4 * i])
        graph[u].append((v, w, c))
        graph[v].append((u, w, c))
    best = {(1, s): 0}
    heap = [(0, 1, s)]
    while heap:
        d, x, ch = heapq.heappop(heap)
        if d != best[(x, ch)]:
            continue
        if x == n:
            print(d)
            return
        for y, w, c in graph[x]:
            t = d + abs(c - ch) + w
            if t < best.get((y, c), 1 << 62):
                best[(y, c)] = t
                heapq.heappush(heap, (t, y, c))
    print(-1)


main()
