import sys
import cmath
import math
from itertools import combinations


def rate_of(a, b):
    root = cmath.sqrt(a * a - 4 * b)
    return max(abs((a + root) / 2), abs((a - root) / 2))


def det(u, v, w):
    return u[0] * (v[1] * w[2] - v[2] * w[1]) - u[1] * (v[0] * w[2] - v[2] * w[0]) + u[2] * (v[0] * w[1] - v[1] * w[0])


def possible(h, r):
    # a = 1 + p - q h, b = p + s h; conditions c . (p, q, s) <= d
    rows = []
    for v in h:
        rows.append(((r - 1, -r * v, -v), r * r - r))
        rows.append(((-r - 1, r * v, -v), r * r + r))
        rows.append(((1, 0, v), r * r))
    for three in combinations(rows, 3):
        c, d = [x[0] for x in three], [x[1] for x in three]
        whole = det(*c)
        if abs(whole) < 1e-14:
            continue
        spot = []
        for j in range(3):
            swapped = [tuple(d[i] if z == j else c[i][z] for z in range(3)) for i in range(3)]
            spot.append(det(*swapped) / whole)
        if all(sum(x * y for x, y in zip(cc, spot)) <= dd + 1e-11 for cc, dd in rows):
            return True
    return False


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        h = [float(v) for v in data[at + 2:at + 2 + n]]
        at += 2 + n
        rates = []
        for _ in range(m):
            kind, eta, beta = data[at], float(data[at + 1]), float(data[at + 2])
            at += 3
            worst = 0
            for v in h:
                if kind == "0":
                    worst = max(worst, rate_of(1 + beta - eta * v, beta))
                else:
                    worst = max(worst, rate_of((1 + beta) * (1 - eta * v), beta * (1 - eta * v)))
            rates.append(worst)
        low = min(rates)
        best = [r < low + 1e-6 for r in rates].index(True)
        steps = -1
        if rates[best] < 1:
            steps, left = 1, rates[best]
            while left > 0.1:
                left *= rates[best]
                steps += 1
        kinds = sorted(set(h))
        lo, hi = 0.0, 1.0
        if len(kinds) == 1:
            hi = 0.0
        while hi - lo > 1e-8:
            mid = (lo + hi) / 2
            if possible(kinds, mid):
                hi = mid
            else:
                lo = mid
        print(" ".join("%.9f" % r for r in rates))
        print(best, steps, "%.9f" % hi)


main()
