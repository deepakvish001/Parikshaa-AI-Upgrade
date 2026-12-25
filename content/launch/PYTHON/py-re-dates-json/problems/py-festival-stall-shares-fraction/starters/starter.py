import sys
from fractions import Fraction
from math import gcd


def settle(shares):
    # TODO: your code here
    return ""


def main():
    lines = sys.stdin.read().split("\n")
    for i in range(1, int(lines[0]) + 1):
        print(settle(lines[i].split()))


main()
