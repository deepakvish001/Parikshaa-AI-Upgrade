import sys
from math import gcd


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:1 + n]
    best = -1
    for i in range(n):
        for j in range(n - 1, i, -1):
            if gcd(a[i], a[j]) == 1:
                best = max(best, j - i)
                break
    print(best)


main()
