import sys
from fractions import Fraction


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    H = Fraction(data[1])   # exact: "2.50" is 5/2
    d = [int(x) for x in data[2:2 + n]]
    # Try every speed from 1 up and simulate the clock exactly with fractions.
    for s in range(1, 100 * max(d) + 1):
        clock = Fraction(0)
        for i in range(n):
            clock += Fraction(d[i], s)
            if i < n - 1 and clock.denominator != 1:
                clock = Fraction(clock.numerator // clock.denominator + 1)   # wait for the next whole hour
        if clock <= H:
            print(s)
            return
    print(-1)


main()
