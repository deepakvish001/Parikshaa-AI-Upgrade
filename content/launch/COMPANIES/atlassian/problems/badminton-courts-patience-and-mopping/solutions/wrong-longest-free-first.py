import sys


def assign_courts(n, k, c, a, d, p):
    # a, d, p are lists of length n. Return a list of n court numbers (0 = goes home).
    free = list(range(1, k + 1))
    busy = []
    result = []
    last = {}
    for i in range(n):
        while busy and busy[0][0] <= a[i]:
            heapq.heappush(free, heapq.heappop(busy)[1])
        court, start = 0, a[i]
        if free:
            oldest = min(free, key=lambda x: (last.get(x, 0), x))
            free.remove(oldest)
            heapq.heapify(free)
            court = oldest
        elif busy[0][0] - a[i] <= p[i]:
            start, court = heapq.heappop(busy)
        if court:
            heapq.heappush(busy, (start + d[i] + c, court))
            last[court] = start + d[i] + c
        result.append(court)  # viz: serve
    return result


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, c = data[:3]
    print(*assign_courts(n, k, c, data[3::3], data[4::3], data[5::3]))


import heapq
main()
