import sys
from math import gcd


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    pilots = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            a, b = pilots[i]
            c, d = pilots[j]
            g = gcd(a, c)
            p = next((k for k in range(2, g + 1) if g % k == 0), 1)
            if b % p == d % p:
                total += 1
    print(total)


main()
