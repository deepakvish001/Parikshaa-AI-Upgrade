import sys
import bisect
import math


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    lots = []
    total = 0
    for x, y in zip(data[1:n + 1], data[n + 1:]):
        bisect.insort(lots, (x / y, x, y))
        total += y
        first = second = 0
        for _, u, v in lots:
            if first + second + u + v >= total:
                p = first * v + u * (total - second)
                g = math.gcd(p, u + v)
                print(p // g, (u + v) // g)
                break
            first += u
            second += v


main()
