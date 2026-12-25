import sys
from heapq import heappush, heappushpop


def ring_cost(n, height, gap):
    # height[i] and gap[i] belong to slab i + 1, for i = 0..n-1. Return the least cost.
    def cost(v):
        # bend points: left holds -(point + off), right holds point - off
        left, right = [-v] * (n + 1), [v] * (n + 1)
        off = 0
        total = abs(v - height[0])
        for i in range(1, n):
            off += gap[i - 1]
            a = height[i]
            top = -heappushpop(left, -(a + off)) - off
            heappush(right, top - off)
            low = heappushpop(right, a - off) + off
            heappush(left, -(low + off))
            total += top - low
        off += gap[n - 1]
        total += sum(-x - off - v for x in left if -x - off > v)
        total += sum(v - x - off for x in right if x + off < v)
        return total

    lo, hi = min(height), max(height)
    return min(cost(v) for v in range(lo, hi + 1))
    while lo < hi:
        mid = (lo + hi) // 2  # viz: try
        if cost(mid) <= cost(mid + 1):
            hi = mid
        else:
            lo = mid + 1
    return cost(lo)


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    print(ring_cost(n, data[1:n + 1], data[n + 1:]))


main()
