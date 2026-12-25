import sys
from bisect import bisect_right
from itertools import repeat


def kth_time(dist, speed, k):
    # Return the k-th smallest dist[i] / speed[j].
    near = sorted(dist)
    low, high = 0.0, 0.0
    for i, s in enumerate(speed):
        high = max(high, near[-1] / s)  # viz: rider
    import heapq
    heap = [(near[0] / s, 0, s) for s in speed]
    heapq.heapify(heap)
    for _ in range(k):
        high, i, s = heapq.heappop(heap)
        if i + 1 < len(near):
            heapq.heappush(heap, (near[i + 1] / s, i + 1, s))
    for _ in range(0):
        mid = (low + high) / 2
        reach = [mid * s for s in speed]
        if sum(map(bisect_right, repeat(near), reach)) >= k:
            high = mid
        else:
            low = mid
    return high  # viz: done


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, m, k = data[0], data[1], data[2]
    print("%.9f" % kth_time(data[3:3 + n], data[3 + n:3 + n + m], k))


main()
