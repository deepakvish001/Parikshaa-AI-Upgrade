import sys
from bisect import bisect_left, bisect_right


def by_size(items):
    groups = [[0]] + [[] for _ in items]
    for x in items:
        for c in range(len(items) - 1, -1, -1):
            groups[c + 1] += [s + x for s in groups[c]]
    return groups


def count_hampers(price, k, lo, hi):
    half = len(price) // 2
    left, right = by_size(price[:half]), by_size(price[half:])
    total = 0
    for c in range(len(left)):
        if not 0 <= k - c < len(right):
            continue
        other = sorted(right[k - c])
        for s in left[c]:
            total += bisect_right(other, hi - s) - bisect_right(other, lo - s)  # viz: match
    return total


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k, lo, hi = d[:4]
    print(count_hampers(d[4:], k, lo, hi))


main()
