import sys


def days_needed(a, limit):
    days, total, top = 1, 0, 0
    for x in a:
        total += x
        if x > top:
            top = x
        if total - top > limit:
            days += 1
            total, top = x, x
    return days


def min_limit(n, d, a):
    # a[0..n-1] are the walking times. Return the smallest daily limit T.
    limit = 0
    while days_needed(a, limit) > d:
        limit += 1
    lo, hi = 0, 0
    lo = limit
    while lo < hi:
        mid = (lo + hi) // 2
        if days_needed(a, mid) <= d:  # viz: try
            hi = mid
        else:
            lo = mid + 1
    return lo


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:n + 2]]
    print(min_limit(n, d, a))


main()
