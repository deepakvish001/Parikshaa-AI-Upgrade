import heapq
import sys


def fastest_walk(n, lanes):
    near = [[] for _ in range(n + 1)]
    for x, y, w, p, c in lanes:
        near[x].append((y, w, p, c))
        near[y].append((x, w, p, c))
    seen = [False] * (n + 1)
    seen[1] = True
    heap = [(0, 1)]
    while heap:
        t, at = heapq.heappop(heap)
        if at == n:
            return t
        for to, w, p, c in near[at]:
            if not seen[to]:
                seen[to] = True
                r = t % (p + c)
                arrive = (t if r < p else t + p + c - r) + w
                heapq.heappush(heap, (arrive, to))
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    print(fastest_walk(n, [data[2 + 5 * i:7 + 5 * i] for i in range(m)]))


main()
