import sys
from fractions import Fraction


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        R, s = int(data[at]), int(data[at + 1])
        at += 2
        slips = []
        for _ in range(s):
            slips.append((int(data[at]), int(data[at + 1]), Fraction(data[at + 2]), Fraction(data[at + 3])))
            at += 4
        trains, total, squares, inside = 0, Fraction(0), Fraction(0), Fraction(0)
        for r in range(1, R + 1):
            n, a, b = 0, Fraction(0), Fraction(0)
            for route, c, m, v in slips:
                if route == r:
                    n += c
                    a += c * m
                    b += c * (v + m * m)
            if n:
                inside += b - a * a / n
            trains += n
            total += a
            squares += b
        mean = total / trains
        inside /= trains
        whole = squares / trains - mean * mean
        between = whole - inside
        share = between / whole if whole > Fraction(1, 10 ** 9) else 0
        print(" ".join("%.6f" % float(x) for x in (mean, inside, between, whole, share)))


main()
