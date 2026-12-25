import sys
from bisect import bisect_left
def walking_total(n, events):
    # events: tuples (1, p, x) or (2, l, r), one a day. The first is of kind 1. Return the answers.
    # H_i after day t = walk_i * (t + 1) - debt_i. Both are straight lines on every piece, so the sum of
    # the first y houses is a fixed part + y * part + y * y * part, kept by the starts of the pieces.
    w0 = [0] * (n + 2)
    w1 = [0] * (n + 2)
    w2 = [0] * (n + 2)
    e0 = [0] * (n + 2)
    e1 = [0] * (n + 2)
    e2 = [0] * (n + 2)

    def start_line(s, a, b, t):
        # from house s on: walk grows by a + b * i (all numbers are doubled to stay whole)
        if s > n:
            return
        c2 = b
        c1 = 2 * a + b
        c0 = -(s - 1) * (c1 + b * (s - 1))
        f0, f1, f2 = c0 * t, c1 * t, c2 * t
        while s <= n:
            w0[s] += c0
            w1[s] += c1
            w2[s] += c2
            e0[s] += f0
            e1[s] += f1
            e2[s] += f2
            s += s & -s

    def between(u, xu, v, xv, sign, t):
        # houses u..v-1: up from centre u, then down to centre v (u = 0 or v = n + 1: no centre there)
        if u == 0:
            start_line(1, sign * (xv + v), -sign, t)
            start_line(v, -sign * (xv + v), sign, t)
        elif v > n:
            start_line(u, sign * (xu - u), sign, t)
        else:
            m = (xv + v - xu + u) // 2 + 1      # the first house that prefers v
            start_line(u, sign * (xu - u), sign, t)
            start_line(m, sign * (xv + v - xu + u), -2 * sign, t)
            start_line(v, -sign * (xv + v), sign, t)

    def houses(y, t):
        a = b = c = d = e = f = 0
        s = y
        while s:
            a += w0[s]
            b += w1[s]
            c += w2[s]
            d += e0[s]
            e += e1[s]
            f += e2[s]
            s &= s - 1
        return ((a + y * (b + y * c)) * (t + 1) - (d + y * (e + y * f))) // 2

    place, extra = [0, n + 1], [0, 0]   # the useful centres, from left to right
    out = []
    for t, event in enumerate(events, 1):
        kind, p, x = event  # viz: event
        if kind == 2:
            out.append(houses(x, t) - houses(p - 1, t))
            continue
        i = bisect_left(place, p)       # the first centre at p or later
        if place[i] <= n and extra[i] + place[i] - p <= x:
            continue
        if place[i - 1] and extra[i - 1] + p - place[i - 1] <= x:
            continue
        lo, hi = i - 1, i
        while place[lo] and x + p - place[lo] <= extra[lo]:
            lo -= 1
        while place[hi] <= n and x + place[hi] - p <= extra[hi]:
            hi += 1
        for j in range(lo, hi):
            if place[j] or place[j + 1] <= n:
                between(place[j], extra[j], place[j + 1], extra[j + 1], -1, t)
        between(place[lo], extra[lo], p, x, 1, t)
        between(p, x, place[hi], extra[hi], 1, t)
        place[lo + 1:hi] = [p]
        extra[lo + 1:hi] = [x]
    return out


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    events = [tuple(data[2 + 3 * j:5 + 3 * j]) for j in range(q)]
    print("\n".join(map(str, walking_total(n, events))))


main()
