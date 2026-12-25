import sys
from fractions import Fraction
from math import gcd


def settle(shares):
    parts = [Fraction(s) for s in shares]
    total = sum(parts, Fraction(0))
    left = 1 - total
    smallest = 1
    for f in parts:
        smallest = smallest * f.denominator // gcd(smallest, f.denominator)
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
