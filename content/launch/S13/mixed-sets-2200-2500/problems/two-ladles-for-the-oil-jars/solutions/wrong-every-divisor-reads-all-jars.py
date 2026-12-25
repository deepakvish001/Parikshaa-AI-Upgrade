import sys
from math import gcd


def main():
    data = list(map(int, sys.stdin.read().split()))
    a = data[1:]
    first = a[0]
    ladles = []
    p = 1
    while p * p <= first:
        if first % p == 0:
            ladles += [p, first // p]
        p += 1
    best = gcd(*a)
    for g in ladles:
        if g <= best:
            continue
        away = 0
        for y in a:
            if y % g:
                away = gcd(away, y)
                if away <= best:
                    break
        if away > best:
            best = min(g, away)
    print(best)


main()
