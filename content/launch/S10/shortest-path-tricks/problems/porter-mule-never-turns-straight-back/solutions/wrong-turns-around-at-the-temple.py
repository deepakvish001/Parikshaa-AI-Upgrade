import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, p = data[:3]
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, w = data[3 + 3 * i:6 + 3 * i]
        near[u].append((v, w, i))
        near[v].append((u, w, i))

    def shortest(start, goal):
        seen = [0] * (n + 1)
        used = set()
        heap = [(0, start, -1)]
        while heap:
            d, at, came = heapq.heappop(heap)
            if at == goal:
                return d
            if (at, came) in used or seen[at] >= 3:
                continue
            used.add((at, came))
            seen[at] += 1
            for to, w, i in near[at]:
                if i != came:
                    heapq.heappush(heap, (d + w, to, i))
        return -1

    a, b = shortest(1, p), shortest(p, n)
    print(-1 if a < 0 or b < 0 else a + b)


import heapq
main()
