import sys
import heapq


def port_report(k, w, ships):
    # ships is a list of (a, d). Return (ships that leave, busiest dock).
    free = list(range(1, k + 1))
    busy = []
    served = [0] * (k + 1)
    left = 0
    for a, d in ships:
        while busy and busy[0][0] <= a:
            heapq.heappush(free, heapq.heappop(busy)[1])
        if free:
            dock = heapq.heappop(free)
            end = a + d
        else:
            if busy[0][0] - a > w:
                left += 1
                continue
            old, dock = heapq.heappop(busy)
            end = old + d
        heapq.heappush(busy, (end, dock))
        served[dock] += 1  # viz: take
    best = max(range(1, k + 1), key=lambda x: (served[x], -x))
    return left, best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, w = data[0], data[1], data[2]
    ships = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    print(*port_report(k, w, ships))


main()
