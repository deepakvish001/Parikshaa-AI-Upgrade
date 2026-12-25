import sys
import math


def longest_block(p, limit):
    best = run = 0
    for r, x in enumerate(p):
        if x > limit:
            run = 0
            continue
        if run and x * p[r - 1] // math.gcd(x, p[r - 1]) <= limit:
            run += 1
        else:
            run = 1
        best = max(best, run)
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(longest_block(data[2:], data[1]))


main()
