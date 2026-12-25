import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, limit, k = data[:4]
    rooms = set(data[4:4 + k])
    near = [[] for _ in range(n + 1)]
    for i in range(4 + k, 4 + k + 3 * m, 3):
        u, v, w = data[i:i + 3]
        near[u].append((v, w))
        near[v].append((u, w))

    def reaches(battery):
        best = [limit + 1] * (n + 1)
        best[1] = 0
        heap = [(0, 1, battery)]
        while heap:
            d, x, left = heapq.heappop(heap)
            if x == n:
                return True
            for y, w in near[x]:
                if w <= left and d + w < best[y]:
                    best[y] = d + w
                    heapq.heappush(heap, (d + w, y, battery if y in rooms else left - w))
        return False

    lo, hi = 0, limit + 1
    while lo < hi:
        mid = (lo + hi) // 2
        if reaches(mid):
            hi = mid
        else:
            lo = mid + 1
    print(lo if lo <= limit else -1)


import heapq
main()
