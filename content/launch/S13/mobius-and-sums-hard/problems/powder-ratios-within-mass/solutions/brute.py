import sys
from math import gcd


def main():
    n, p, q = map(int, sys.stdin.read().split())
    seen = set()
    x = 1
    while p * x + q <= n:
        y = 1
        while p * x + q * y <= n:
            d = gcd(x, y)
            seen.add((x // d, y // d))
            y += 1
        x += 1
    print(len(seen))


main()
