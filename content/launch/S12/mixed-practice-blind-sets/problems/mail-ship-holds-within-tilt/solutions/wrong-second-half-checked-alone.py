import sys
from bisect import bisect_left, bisect_right


def safe_loadings(n, w, big, last):
    # Return the number of ways to choose holds; big is B and last is T.
    half = n // 2
    first = [0]
    for x in w[:half]:
        first = [t for d in first for t in (d + x, d - x) if -big <= t <= big]
    first.sort()
    second = [(0, 0, 0)]
    for x in w[half:]:
        grown = []
        for s, low, high in second:
            for t in (s + x, s - x):
                a = t if t < low else low
                b = t if t > high else high
                if b - a <= 2 * big:
                    grown.append((t, a, b))
        second = grown
    total = 0
    for s, low, high in second:
        if low < -big or high > big:
            continue
        lo = -last - s
        hi = last - s
        if lo <= hi:
            left, right = bisect_left(first, lo), bisect_right(first, hi)
            total += right - left  # viz: match
    return total


def main():
    data = sys.stdin.read().split()
    n, big, last = int(data[0]), int(data[1]), int(data[2])
    w = [int(x) for x in data[3:]]
    print(safe_loadings(n, w, big, last))


main()
