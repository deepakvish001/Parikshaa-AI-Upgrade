import sys
from collections import deque


def windows_within(a, limit):
    high, low = deque(), deque()
    left = total = 0
    for right, x in enumerate(a):
        while high and a[high[-1]] <= x:
            high.pop()
        high.append(right)
        while low and a[low[-1]] >= x:
            low.pop()
        low.append(right)
        if a[high[0]] - a[low[0]] > limit:
            left = right
            high.clear()
            low.clear()
            high.append(right)
            low.append(right)
        total += right - left + 1
    return total


def kth_swing(pulse, k):
    lo, hi = 0, max(pulse) - min(pulse)
    while lo < hi:
        mid = (lo + hi) // 2  # viz: mid
        total = windows_within(pulse, mid)
        lo, hi = (lo, mid) if total >= k else (mid + 1, hi)  # viz: try
    return lo


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(kth_swing(data[2:], data[1]))


main()
