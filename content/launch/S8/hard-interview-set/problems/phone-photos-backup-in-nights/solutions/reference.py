import sys


def longest_night(s, k):
    lo, hi = 2 * max(s), sum(s) + max(s)
    while lo < hi:
        mid = (lo + hi) // 2  # viz: mid
        used, total, top = 1, 0, 0
        for x in s:
            if total + x + max(top, x) > mid:
                used, total, top = used + 1, 0, 0
            total += x
            top = max(top, x)
        lo, hi = (lo, mid) if used <= k else (mid + 1, hi)  # viz: try
    return lo


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(longest_night(data[2:], data[1]))


main()
