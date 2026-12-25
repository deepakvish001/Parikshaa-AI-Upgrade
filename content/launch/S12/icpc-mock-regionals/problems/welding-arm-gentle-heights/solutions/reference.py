import sys


def least_error(a, U, D):
    # Return the smallest sum of |b_i - a_i| with -D <= b_{i+1} - b_i <= U.
    low = [-a[0]]  # max-heap of the break points left of the minimum (negated)
    high = [a[0]]  # min-heap of the break points right of it
    shift_low = shift_high = 0
    error = 0
    for x in a[1:]:
        shift_low -= D
        shift_high += U
        left = -low[0] + shift_low
        right = high[0] + shift_high
        if x < left:
            error += left - x
            heapq.heappush(low, -(x - shift_low))
            moved = -heapq.heappushpop(low, -(x - shift_low)) + shift_low
            heapq.heappush(high, moved - shift_high)  # viz: below
        elif x > right:
            error += x - right
            heapq.heappush(high, x - shift_high)
            moved = heapq.heappushpop(high, x - shift_high) + shift_high
            heapq.heappush(low, -(moved - shift_low))  # viz: above
        else:
            heapq.heappush(low, -(x - shift_low))
            heapq.heappush(high, x - shift_high)  # viz: inside
    return error


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(least_error(data[3:], data[1], data[2]))


import heapq
main()
