import sys
import heapq


def best_profit(days):
    # days holds (a, p, b, s, lo, hi, h). Return the largest profit, or None if it is impossible.
    low = high = 0   # the stock can be low..high
    profit = 0       # the best profit when the stock is low
    fee = 0          # every step in the heaps still has to be lowered by this
    left = []        # how many equal steps an entry has
    large, small = [], []
    for a, p, b, s, lo, hi, h in days:
        if b > 0:
            heapq.heappush(large, (s - fee, len(left)))
            heapq.heappush(small, (fee - s, len(left)))
            left.append(b)
            low -= b
            profit += b * s
        while low < 0:
            key, i = large[0]
            many = min(left[i], -low)
            left[i] -= many
            low += many
            profit -= many * (key + fee)
            if left[i] == 0:
                heapq.heappop(large)
        if a > 0:
            heapq.heappush(large, (p - fee, len(left)))
            heapq.heappush(small, (fee - p, len(left)))
            left.append(a)
            high += a
        if high < lo or low > hi:
            return None
        while low < lo:
            key, i = large[0]
            many = min(left[i], lo - low)
            left[i] -= many
            low += many
            profit -= many * (key + fee)
            if left[i] == 0:
                heapq.heappop(large)
        while high > hi:
            i = small[0][1]
            many = min(left[i], high - hi)
            left[i] -= many
            high -= many
            if left[i] == 0:
                heapq.heappop(small)
        fee += h
        profit -= low * h  # viz: night
    return profit


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    days = [tuple(data[at:at + 7]) for at in range(1, 7 * data[0] + 1, 7)]
    answer = best_profit(days)
    print("IMPOSSIBLE" if answer is None else answer)


main()
