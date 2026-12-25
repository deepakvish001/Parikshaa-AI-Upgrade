import sys
from fractions import Fraction


def main():
    it = iter(map(int, sys.stdin.read().split()))
    for _ in range(next(it)):
        m = next(it)
        pts = [(next(it), next(it)) for _ in range(m)]
        sx = sum(h for h, y in pts)
        sy = sum(y for h, y in pts)
        sxx = sum(h * h for h, y in pts)
        sxy = sum(h * y for h, y in pts)
        slope = Fraction(m * sxy - sx * sy, m * sxx - sx * sx)
        start = (sy - slope * sx) / m
        total = sum((y - slope * h - start) ** 2 for h, y in pts)
        print("%.8f %.8f %.8f" % (float(slope), float(start), float(total)))


main()
