import sys
import math


def below(z):
    return 0.5 * math.erfc(-z / math.sqrt(2))


def halve(ok, lo, hi):
    for _ in range(200):
        mid = (lo + hi) / 2
        if ok(mid):
            hi = mid
        else:
            lo = mid
    return hi


def plan(p, lift, w, alpha, power, visitors):
    q = p * (1 + lift)
    m = (1 - w) * p + w * q
    cut = halve(lambda z: 2 * below(-z) <= alpha, 0.0, 10.0)

    def enough(total):
        new, old = w * total, (1 - w) * total
        s0 = math.sqrt(m * (1 - m) * (1 / old + 1 / new))
        s1 = math.sqrt(p * (1 - p) / old + q * (1 - q) / new)
        return below((abs(q - p) - cut * s0) / s1) >= power

    top = 1.0
    while not enough(top):
        top *= 2
    total = halve(enough, 0.0, top)
    old, new = math.ceil((1 - w) * total), math.ceil(w * total)
    return old, new, -(-(old + new) // visitors)


def main():
    rows = sys.stdin.read().split("\n")
    for row in rows[1:1 + int(rows[0])]:
        v = row.split()
        print(*plan(*[float(x) for x in v[:5]], int(v[5])))


main()
