import sys
import math
from fractions import Fraction


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, c = int(data[at]), int(data[at + 1]), Fraction(data[at + 2])
        at += 3
        x = [math.log10(int(v)) for v in data[at:at + n]]
        at += n
        p = [Fraction(v) for v in data[at:at + n]]
        at += n
        for v in data[at:at + m]:
            k = int(v)
            a = [q ** k for q in p]
            rise = max(a[i + 1] - a[i] for i in range(n - 1))
            jump = float(rise / (a[-1] - a[0]))
            place = -1.0
            for i in range(n):
                if a[i] >= c:
                    place = x[i]
                    if i > 0:
                        part = float((c - a[i - 1]) / (a[i] - a[i - 1]))
                        place = x[i - 1] + part * (x[i] - x[i - 1])
                    break
            print("%.9f %.9f" % (jump, place))
        at += m


main()
