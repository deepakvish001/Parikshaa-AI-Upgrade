import sys
from math import gcd


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    a = data[3:3 + n]
    b = data[3 + n:3 + n + m]
    cuts = sorted((gcd(x, y) for x in a for y in b), reverse=True)
    for k in data[3 + n + m:]:
        print(cuts[k - 1])


main()
