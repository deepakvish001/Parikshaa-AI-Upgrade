import sys
import math


def main():
    total, k, lo, hi = map(int, sys.stdin.read().split())
    good = 0
    for t in range(lo, hi + 1):
        if total // math.gcd(total, t) >= k:
            good += 1
    print(good)


main()
