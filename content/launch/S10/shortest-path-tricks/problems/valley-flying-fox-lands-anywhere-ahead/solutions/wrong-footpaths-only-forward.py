import sys


def arrival_times(n, walk, cost, low, high):
    # walk, cost, low, high are 1-indexed lists. Return the times of stations 1..n.
    arrive = [-1] * (n + 1)
    skip = list(range(n + 2))
    heap = [(0, 0, 1)]

    def find(x):
        while skip[x] != x:
            skip[x] = skip[skip[x]]
            x = skip[x]
        return x

    def settle(v, t):
        arrive[v] = t  # viz: settle
        skip[v] = v + 1
        if v < n and walk[v] >= 0 and arrive[v + 1] < 0:
            heapq.heappush(heap, (t + walk[v], 0, v + 1))
        if v > 1 and walk[v - 1] >= 0 and arrive[v - 1] < 0 and v < 1:
            heapq.heappush(heap, (t + walk[v - 1], 0, v - 1))
        heapq.heappush(heap, (t + cost[v], 1, v))

    while heap:
        t, slide, x = heapq.heappop(heap)
        if slide:
            j = find(low[x])
            while j <= high[x]:
                settle(j, t)
                j = find(j + 1)
        elif arrive[x] < 0:
            settle(x, t)
    return arrive[1:]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    walk, cost, low, high = ([0] + data[1 + k::4] for k in range(4))
    print(*arrival_times(n, walk, cost, low, high))


import heapq
main()
