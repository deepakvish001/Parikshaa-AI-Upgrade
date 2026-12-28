import sys
from fractions import Fraction


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        x = [Fraction(v) for v in data[at + 1:at + 1 + n]]
        y = [Fraction(v) for v in data[at + 1 + n:at + 1 + 2 * n]]
        at += 1 + 2 * n
        # n * height + sx * slope = sy   and   sx * height + sxx * slope = sxy
        sx = sy = sxx = sxy = Fraction(0)
        for p, q in zip(x, y):
            sx += p
            sy += q
            sxx += p * p
            sxy += p * q
        below = sxx - sx * sx / n
        slope = (sxy - sx * sy / n) / below if below != 0 else Fraction(0)
        height = (sy - sx * slope) / n
        print("%.6f %.6f" % (float(slope), float(height)))


main()
