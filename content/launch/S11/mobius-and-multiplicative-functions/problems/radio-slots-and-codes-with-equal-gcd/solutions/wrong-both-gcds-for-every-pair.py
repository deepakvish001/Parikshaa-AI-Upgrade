import sys
from math import gcd


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:1 + n]
    total = 0
    for i in range(1, n + 1):
        for j in range(i + 1, n + 1):
            if gcd(i, j) == gcd(a[i - 1], a[j - 1]):
                total += 1
    print(total)


main()
