import sys
from heapq import heappush, heappop


def smallest_basket(n, k, w, d):
    # w[i] sacks for truck i, which leaves at minute d[i]. Return the size or -1.
    order = sorted(zip(d, w))

    def full_trucks(x):
        heap = []
        clock = 0
        for leaves, sacks in order:
            trips = (sacks + x - 1) // x
            clock += trips
            heappush(heap, -trips)
            if clock > leaves:  # viz: truck
                clock += heappop(heap)
        return len(heap)

    lo, hi = 1, max(w)
    if full_trucks(hi) < k:
        return -1
    while lo < hi:
        mid = (lo + hi) // 2
        if full_trucks(mid) >= k:
            hi = mid
        else:
            lo = mid + 1
    return lo


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    print(smallest_basket(n, k, data[2::2], data[3::2]))


main()
