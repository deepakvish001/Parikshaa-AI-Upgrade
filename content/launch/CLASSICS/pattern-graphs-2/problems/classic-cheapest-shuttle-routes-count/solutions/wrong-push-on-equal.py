import sys


def count_routes(n, roads):
    # roads is a list of (u, v, t). Return the number of fastest routes from 1 to n, mod 1000000007.
    near = [[] for _ in range(n + 1)]
    for u, v, t in roads:
        near[u].append((v, t))
        near[v].append((u, t))
    best = [10**18] * (n + 1)
    ways = [0] * (n + 1)
    best[1], ways[1] = 0, 1
    heap = [(0, 1)]
    while heap:
        d, u = heapq.heappop(heap)  # viz: take
        if d > best[u]:
            continue
        for v, t in near[u]:
            total = d + t
            if total < best[v]:
                best[v], ways[v] = total, ways[u]
                heapq.heappush(heap, (total, v))
            elif total == best[v]:
                ways[v] = (ways[v] + ways[u]) % 1000000007
                heapq.heappush(heap, (total, v))
    return ways[n]


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    roads = [(int(data[2 + 3 * i]), int(data[3 + 3 * i]), int(data[4 + 3 * i])) for i in range(m)]
    print(count_routes(n, roads))


import heapq

main()
