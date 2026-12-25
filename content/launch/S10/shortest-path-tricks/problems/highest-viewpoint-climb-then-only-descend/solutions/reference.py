import sys


def best_view(n, height, paths, limit):
    # height[1..n], paths holds (u, v, len). Return (summit height, length) or (-1, -1).
    near = [[] for _ in range(n + 1)]
    for u, v, w in paths:
        near[u].append((v, w))
        near[v].append((u, w))

    def climb(start):
        dist = [float("inf")] * (n + 1)
        dist[start] = 0
        heap = [(0, start)]
        while heap:
            d, x = heapq.heappop(heap)
            if d > dist[x]:
                continue
            for y, w in near[x]:
                if height[y] >= height[x] and d + w < dist[y]:
                    dist[y] = d + w  # viz: climb
                    heapq.heappush(heap, (d + w, y))
        return dist

    first, second = climb(1), climb(n)
    best_high, best_len = -1, -1
    for x in range(1, n + 1):
        total = first[x] + second[x]
        if total <= limit and (height[x] > best_high or (height[x] == best_high and total < best_len)):
            best_high, best_len = height[x], total
    return best_high, best_len


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, limit = data[:3]
    height = [0] + data[3:3 + n]
    paths = [tuple(data[i:i + 3]) for i in range(3 + n, 3 + n + 3 * m, 3)]
    high, length = best_view(n, height, paths, limit)
    if high < 0:
        print(-1)
    else:
        print(high, length)


import heapq
main()
