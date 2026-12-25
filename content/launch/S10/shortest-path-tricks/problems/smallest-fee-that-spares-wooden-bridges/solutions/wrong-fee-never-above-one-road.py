import sys
import heapq


def smallest_fee(n, roads, limit):
    # roads holds (u, v, len, wood). Return the smallest fee, or -1.
    adj = [[] for _ in range(n + 1)]
    lengths = []
    for u, v, length, wood in roads:
        adj[u].append((v, length, wood))
        adj[v].append((u, length, wood))
        lengths.append(length)

    def most(fee):
        # the largest number of bridges on a cheapest route, n + 1 if there is no route
        best = [(float("inf"), 0)] * (n + 1)
        best[1] = (0, 0)
        heap = [(0, 0, 1)]
        while heap:
            cost, minus, u = heapq.heappop(heap)
            if (cost, minus) != best[u]:
                continue
            if u == n:
                return -minus
            for v, length, wood in adj[u]:
                label = (cost + length + fee * wood, minus - wood)
                if label < best[v]:
                    best[v] = label
                    heapq.heappush(heap, (label[0], label[1], v))
        return n + 1

    low, high = 0, max(lengths, default=0) + 1
    if most(high) > limit:
        return -1
    while low < high:
        mid = (low + high) // 2
        count = most(mid)  # viz: try
        if count <= limit:
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, limit = data[:3]
    roads = [tuple(data[3 + 4 * i:7 + 4 * i]) for i in range(m)]
    print(smallest_fee(n, roads, limit))


main()
