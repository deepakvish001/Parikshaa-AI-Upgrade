import sys
from math import sqrt


def min_range(x, y, k):
    # Return the smallest range (a float).
    low = 0.0
    for i, b in enumerate(y):
        low = max(low, float(b))  # viz: point
    high = low + 2000001.0
    points = [(a, b * b) for a, b in zip(x, y)]
    for _ in range(55):
        mid = (low + high) / 2
        square = mid * mid
        spans = [(a + (h := sqrt(square - c)), a - h) for a, c in points]
        spans = [s for _, s in sorted(zip(x, spans))]
        used, last = 0, -1e18
        for right, left in spans:
            if left > last:
                used += 1
                last = right
        if used <= k:
            high = mid
        else:
            low = mid
    return high  # viz: done


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, k = data[0], data[1]
    v = data[2:2 + 2 * n]
    print("%.9f" % min_range(v[0::2], v[1::2], k))


main()
