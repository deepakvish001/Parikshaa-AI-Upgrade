import sys
from math import gcd


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        n, a, b, c, d = data[1 + 5 * i:6 + 5 * i]
        total = 0
        for q in range(1, n + 1):
            for p in range(1, q + 1):
                if a * q <= p * b and p * d <= c * q and gcd(p, q) == 1:
                    total += 1
        print(total)


main()
