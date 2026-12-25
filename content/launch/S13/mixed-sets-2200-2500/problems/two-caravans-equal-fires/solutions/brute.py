import sys
from math import gcd


def main():
    A, B = map(int, sys.stdin.read().split())
    good = 0
    for a in range(1, A + 1):
        for b in range(1, B + 1):
            g = gcd(a, b)
            if (a // g + b // g) % g == 0:
                good += 1
    print(good)


main()
