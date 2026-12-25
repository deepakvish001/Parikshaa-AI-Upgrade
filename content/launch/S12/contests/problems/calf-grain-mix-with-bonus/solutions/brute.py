import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    grains = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    at = 2 + 2 * n
    for _ in range(q):
        low, high, s = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        best = None
        for x, y in grains:
            if low <= x <= high:
                v = Fraction(y - s * x)
                best = v if best is None else min(best, v)
        for a, ya in grains:
            for b, yb in grains:
                if a < b and max(a, low) <= min(b, high):
                    for t in (max(a, low), min(b, high)):
                        v = ya + Fraction((yb - ya) * (t - a), b - a) - s * t
                        best = v if best is None else min(best, v)
        print(-1 if best is None else "%d %d" % (best.numerator, best.denominator))


from fractions import Fraction

main()
