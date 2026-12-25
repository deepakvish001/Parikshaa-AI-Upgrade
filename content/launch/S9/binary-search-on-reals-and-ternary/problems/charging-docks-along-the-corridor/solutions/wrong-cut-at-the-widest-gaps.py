import sys
from math import sqrt


def min_range(x, y, k):
    # Return the smallest range (a float).
    low = 0.0
    for i, b in enumerate(y):
        low = max(low, float(b))  # viz: point
    order = sorted(zip(x, y))
    cuts = sorted(sorted(range(1, len(order)), key=lambda i: order[i - 1][0] - order[i][0])[:k - 1])
    worst = 0.0
    for a, b in zip([0] + cuts, cuts + [len(order)]):
        part = order[a:b]
        half = (part[-1][0] - part[0][0]) / 2
        worst = max(worst, sqrt(half * half + max(q for p, q in part) ** 2))
    return worst
    high = low + 2000001.0
    points = [(a, b * b) for a, b in zip(x, y)]
    for _ in range(55):
        mid = (low + high) / 2
        square = mid * mid
        spans = [(a + (h := sqrt(square - c)), a - h) for a, c in points]
        spans.sort()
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
