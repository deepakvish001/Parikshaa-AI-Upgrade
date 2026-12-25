import sys
import math


def longest_block(p, limit):
    ends = []
    best = 0
    for r, x in enumerate(p):
        fresh = []
        if x <= limit:
            fresh.append((x, r))
        for value, start in ends:
            factor = x // math.gcd(value, x)
            if value > limit // factor:
                continue
            value *= factor
            if fresh and fresh[-1][0] == value:
                fresh[-1] = (value, start)
            else:
                fresh.append((value, start))
        ends = fresh
        if ends:
            best = max(best, r - ends[-1][1] + 1)  # viz: room
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(longest_block(data[2:], data[1]))


main()
