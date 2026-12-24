import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, n = data[0], data[1]
    busy = [(0, r) for r in range(1, k + 1)]
    heapq.heapify(busy)
    clock = 0
    out = []
    for i in range(n):
        t, d = data[2 + 2 * i], data[3 + 2 * i]
        free_at, rider = heapq.heappop(busy)
        clock = max(clock, t, free_at)
        heapq.heappush(busy, (clock + d, rider))
        out.append(rider)
    print(*out)


import heapq

main()
