import sys
from math import gcd


def main():
    data = list(map(int, sys.stdin.read().split()))
    a = data[1:]
    best = gcd(*a)
    for g in {gcd(a[0], y) for y in a}:
        away = gcd(*[y for y in a if y % g], 0)
        if away:
            best = max(best, min(g, away))
    print(best)


main()
