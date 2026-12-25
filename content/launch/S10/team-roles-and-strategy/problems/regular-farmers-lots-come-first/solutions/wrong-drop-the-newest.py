import sys


def most_sold(d, c, r):
    # d[i], c[i], r[i]: minutes, cut-off and regular flag of lot i+1. Return the count, or -1.
    heap = []  # minutes of the optional lots taken, stored negative
    total = 0
    kept = 0
    for cut, need, regular in sorted(zip(c, d, r)):
        total += need
        kept += 1
        if regular == 0:
            if total > cut:
                total -= need
                kept -= 1
            else:
                heapq.heappush(heap, -need)
        while total > cut:  # viz: check
            if len(heap) == 0:
                return -1
            total += heapq.heappop(heap)
            kept -= 1
    return kept


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(most_sold(data[1:n + 1], data[n + 1:2 * n + 1], data[2 * n + 1:]))


import heapq

main()
