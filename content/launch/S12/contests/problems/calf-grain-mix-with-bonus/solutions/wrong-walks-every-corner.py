import sys
from bisect import bisect_left, bisect_right
from math import gcd


def cheapest_mix(grains, days):
    # grains: list of (protein, price). days: list of (L, R, s).
    # Return for each day (p, d), or None when no mix fits.
    xs, ys = [], []
    for x, y in sorted(grains):
        if xs and xs[-1] == x:
            continue
        while len(xs) > 1 and (xs[-1] - xs[-2]) * (y - ys[-2]) <= (ys[-1] - ys[-2]) * (x - xs[-2]):
            xs.pop()
            ys.pop()
        xs.append(x)
        ys.append(y)
    # an edge's slope is below s exactly when s is above its floor, so compare floors
    slopes = [(ys[i + 1] - ys[i]) // (xs[i + 1] - xs[i]) for i in range(len(xs) - 1)]
    answers = []
    for low, high, s in days:
        low, high = max(low, xs[0]), min(high, xs[-1])
        if low > high:
            answers.append(None)
            continue
        k = 0
        while k + 1 < len(xs) and ys[k + 1] - ys[k] < s * (xs[k + 1] - xs[k]):
            k += 1
        t = xs[k]
        t = min(max(t, low), high)
        i = bisect_right(xs, t) - 1
        p, d = ys[i] - s * t, 1
        if xs[i] < t:
            d = xs[i + 1] - xs[i]
            p = (ys[i] - s * t) * d + (ys[i + 1] - ys[i]) * (t - xs[i])
        g = gcd(p, d)
        answers.append((p // g, d // g))  # viz: answer
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    grains = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    start = 2 + 2 * n
    days = [tuple(data[start + 3 * j : start + 3 * j + 3]) for j in range(q)]
    print("\n".join("-1" if a is None else "%d %d" % a for a in cheapest_mix(grains, days)))


main()
