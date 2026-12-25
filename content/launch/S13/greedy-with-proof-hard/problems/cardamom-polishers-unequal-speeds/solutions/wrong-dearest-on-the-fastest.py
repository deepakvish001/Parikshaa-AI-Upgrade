import sys
from fractions import Fraction


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, hours = data[:3]
    speeds = sorted(data[3:3 + m], reverse=True)
    lots = sorted(([data[4 + m + 2 * i], Fraction(data[3 + m + 2 * i])] for i in range(n)), key=lambda x: -x[0])
    now, earned = Fraction(0), Fraction(0)
    while lots and now < hours:
        working = lots[:m]
        step = min([hours - now] + [lot[1] / s for lot, s in zip(working, speeds)])
        for lot, s in zip(working, speeds):
            lot[1] -= step * s
            earned += step * s * lot[0]
        now += step
        lots = [lot for lot in lots if lot[1] > 0]
    print(int(earned))


main()
