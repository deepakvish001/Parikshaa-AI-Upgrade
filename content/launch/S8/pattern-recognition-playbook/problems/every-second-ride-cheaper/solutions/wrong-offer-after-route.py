import sys
import heapq


def cheapest_trip(n, D, a, b, f):
    near = [[] for _ in range(n + 1)]
    for x, y, fare in zip(a, b, f):
        near[x].append((y, fare))
        near[y].append((x, fare))
    full = [10**18] * (n + 1)
    paid = [0] * (n + 1)
    hops = [0] * (n + 1)
    full[1] = 0
    heap = [(0, 1)]
    while heap:
        cost, stop = heapq.heappop(heap)
        if cost > full[stop]:
            continue
        if stop == n:
            return paid[n]
        for to, fare in near[stop]:
            if cost + fare < full[to]:
                full[to] = cost + fare
                hops[to] = hops[stop] + 1
                paid[to] = paid[stop] + (max(0, fare - D) if hops[to] % 2 == 0 else fare)
                heapq.heappush(heap, (full[to], to))
    return -1


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, D = d[:3]
    print(cheapest_trip(n, D, d[3::3], d[4::3], d[5::3]))


main()
