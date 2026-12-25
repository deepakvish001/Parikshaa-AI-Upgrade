import sys
import math


def longest_block(p, limit):
    value, start, best = 1, 0, 0
    for r, x in enumerate(p):
        value = value * x // math.gcd(value, x)
        if value > limit:
            value, start = x, r
        if value <= limit:
            best = max(best, r - start + 1)
        else:
            value, start = 1, r + 1
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(longest_block(data[2:], data[1]))


main()
