import sys
from heapq import heappush, heappop


def longest_even(n, d, w):
    # w is a list of n weights. Return (length, start), start counted from 1.
    low, high = [], []
    left = best = start = 0

    def two_ends(heap):
        while heap[0][1] < left:
            heappop(heap)
        first = heappop(heap)
        while heap[0][1] < left:
            heappop(heap)
        kept = []
        while heap and (heap[0][1] < left or heap[0][0] == first[0]):
            item = heappop(heap)
            if item[1] >= left:
                kept.append(item)
        second = heap[0][0] if heap else first[0]
        for item in kept:
            heappush(heap, item)
        heappush(heap, first)
        return first[0], second

    for right in range(n):
        heappush(low, (w[right], right))  # viz: add
        heappush(high, (-w[right], right))
        while right - left >= 2:
            mn1, mn2 = two_ends(low)
            mx1, mx2 = two_ends(high)
            if -mx2 - mn1 <= d or -mx1 - mn2 <= d:
                break
            left += 1
        if right - left + 1 > best:
            best, start = right - left + 1, left + 1
    return best, start


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    print(*longest_even(n, d, data[2:]))


main()
