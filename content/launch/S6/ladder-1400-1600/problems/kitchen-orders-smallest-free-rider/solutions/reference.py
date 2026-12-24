import sys


def assign_riders(k, t, d):
    free = list(range(1, k + 1))
    busy = []
    clock = 0
    riders = []
    for start, length in zip(t, d):
        clock = max(clock, start)
        if not free and busy[0][0] > clock:
            clock = busy[0][0]
        while busy and busy[0][0] <= clock:
            heapq.heappush(free, heapq.heappop(busy)[1])
        rider = heapq.heappop(free)
        heapq.heappush(busy, (clock + length, rider))
        riders.append(rider)  # viz: give
    return riders


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, n = data[0], data[1]
    print(*assign_riders(k, data[2:2 + 2 * n:2], data[3:3 + 2 * n:2]))


import heapq

main()
