import sys


def ring_cost(a, g):
    # |h[i] - h[i + 1]| <= g[i], and g[n - 1] is for the last and first plot. Return the cost.
    n = len(a)

    def cost_with_first(t):
        left, right = [-t] * n, [t] * n
        widen = 0
        base = abs(t - a[0])
        for i in range(1, n):
            widen += g[i - 1]
            x = a[i]
            low = -left[0] - widen
            high = right[0] + widen
            if x < low:
                base += low - x
                heapq.heapreplace(left, -(x + widen))
                heapq.heappush(left, -(x + widen))
                heapq.heappush(right, low - widen)
            elif x > high:
                base += x - high
                heapq.heapreplace(right, x - widen)
                heapq.heappush(right, x - widen)
                heapq.heappush(left, -(high + widen))
            else:
                heapq.heappush(left, -(x + widen))
                heapq.heappush(right, x - widen)
        y = min(max(-left[0] - widen, t - g[n - 1]), t + g[n - 1])
        base += sum(max(0, -v - widen - y) for v in left)
        base += sum(max(0, y - v - widen) for v in right)
        return base

    return min(cost_with_first(t) for t in range(min(a), max(a) + 1))
    lo, hi = min(a), max(a)
    while lo < hi:
        mid = (lo + hi) // 2
        if cost_with_first(mid) <= cost_with_first(mid + 1):  # viz: probe
            hi = mid
        else:
            lo = mid + 1
    return cost_with_first(lo)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    print(ring_cost(data[1 : n + 1], data[n + 1 : 2 * n + 1]))


import heapq

main()
