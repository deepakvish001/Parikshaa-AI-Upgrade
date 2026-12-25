import sys
from fractions import Fraction
from math import gcd


def settle(shares):
    parts = [Fraction(s) for s in shares]
    total = sum(parts, Fraction(0))
    left = 1 - total
    smallest = 1
    for s in shares:
        d = int(s.split("/")[1])
        smallest = smallest * d // gcd(smallest, d)
    packet = 0
    for f in parts:
        packet = gcd(packet, int(f * smallest))
    return (f"{total.numerator}/{total.denominator} {left.numerator}/{left.denominator} "
            f"{smallest} {packet}")


def main():
    lines = sys.stdin.read().split("\n")
    for i in range(1, int(lines[0]) + 1):
        print(settle(lines[i].split()))


main()
