import sys
import heapq


def cheapest_trip(n, D, a, b, f):
    near = [[] for _ in range(n + 1)]
    for x, y, fare in zip(a, b, f):
        near[x].append((y, fare))
        near[y].append((x, fare))
    best = [10**18] * (2 * n + 2)
    best[2] = 0
    heap = [(0, 2)]
    while heap:
        cost, state = heapq.heappop(heap)
        if cost > best[state]:
            continue
        stop, odd = state // 2, state % 2  # viz: pop
        if stop == n:
            return cost
        for to, fare in near[stop]:
            price = cost + (max(0, fare - D) if odd else fare)
            nxt = 2 * to + 1 - odd
            if price < min(best[2 * to], best[2 * to + 1]):
                best[nxt] = price
                heapq.heappush(heap, (price, nxt))
    return -1


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, D = d[:3]
    print(cheapest_trip(n, D, d[3::3], d[4::3], d[5::3]))


main()
