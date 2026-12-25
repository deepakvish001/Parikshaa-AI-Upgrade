import sys
from math import gcd


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, a = data[0], data[1:]
    best = 0
    for mask in range(1 << (n - 1)):
        one, two = a[n - 1], 0
        for i in range(n - 1):
            if mask >> i & 1:
                one = gcd(one, a[i])
            else:
                two = gcd(two, a[i])
        if two:
            best = max(best, min(one, two))
    print(best)


main()
