import sys
from heapq import heappop, heappush


def porter_cost(n, step, post):
    # post[i] is the post of day i + 1, for i = 0..n-1. Return the least total cost.
    # left holds (-point - off, weight), right holds (point - off, weight)
    left, right = [(0, 10**9)], [(0, 10**9)]
    off = 0

    def lift(src, dst, c, w):
        # put weight w at c, then hand the outermost weight w to the other heap
        c -= off
        heappush(src, (c, w))
        paid = 0
        while w:
            key, have = heappop(src)
            take = min(have, w)
            w -= take
            paid += take * (c - key)
            heappush(dst, (-key - 2 * off, take))
            if have > take:
                heappush(src, (key, have - take))
        return paid

    total = 0  # 2 * step times the cost
    for day in range(1, n + 1):
        off += step
        a = post[day - 1]
        lo = a - (a - day % 2 * step) % (2 * step)
        hi = lo + 2 * step
        total += lift(left, right, -lo, hi - a) + lift(right, left, lo, hi - a)
        total += lift(left, right, -hi, a - lo) + lift(right, left, hi, a - lo)  # viz: day
    return total // (2 * step)


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(porter_cost(data[0], data[1], data[2:]))


main()
