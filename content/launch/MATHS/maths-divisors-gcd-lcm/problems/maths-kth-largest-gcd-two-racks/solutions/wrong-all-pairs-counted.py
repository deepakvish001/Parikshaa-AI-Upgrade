import sys
from math import gcd


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    a = data[3:3 + n]
    b = data[3 + n:3 + n + m]
    top = max(max(a), max(b))
    seen = [0] * (top + 1)
    for x in a:
        for y in b:
            seen[gcd(x, y)] += 1
    for k in data[3 + n + m:]:
        left, d = k, top
        while left > seen[d]:
            left -= seen[d]
            d -= 1
        print(d)


main()
