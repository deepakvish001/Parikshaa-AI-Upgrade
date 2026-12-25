import sys
from math import sqrt


def min_range(x, y, k):
    # Return the smallest range (a float).
    low = 0.0
    for i, b in enumerate(y):
        low = max(low, float(b))  # viz: point
    order = sorted(zip(x, y))
    n = len(order)

    def cost(i, j):
        group = order[i:j]
        a, b = group[0][0], group[-1][0]
        for _ in range(50):
            c, d = a + (b - a) / 3, b - (b - a) / 3
            if max((c - p) ** 2 + q * q for p, q in group) < max((d - p) ** 2 + q * q for p, q in group):
                b = d
            else:
                a = c
        return sqrt(max((a - p) ** 2 + q * q for p, q in group))

    best = [0.0] + [1e18] * n
    for _ in range(k):
        best = [0.0] + [min(max(best[i], cost(i, j)) for i in range(j)) for j in range(1, n + 1)]
    return best[n]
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
