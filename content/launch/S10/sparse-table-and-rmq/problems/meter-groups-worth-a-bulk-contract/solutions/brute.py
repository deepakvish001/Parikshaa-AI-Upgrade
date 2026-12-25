import sys
import math


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, t = data[0], data[1]
    a = data[2:2 + n]
    total = 0
    for l in range(n):
        g = 0
        for r in range(l, n):
            g = math.gcd(g, a[r])
            if g * (r - l + 1) >= t:
                total += 1
    print(total)


main()
