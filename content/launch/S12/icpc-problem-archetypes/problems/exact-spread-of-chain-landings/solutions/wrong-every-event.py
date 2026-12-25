import sys
from math import gcd


def main():
    data = sys.stdin.read().split()
    for c in range(int(data[0])):
        n, m, a, b = [int(x) for x in data[1 + 4 * c:5 + 4 * c]]
        s1 = s2 = 0
        for i in range(n):
            x = (a * i + b) % m
            s1 += x
            s2 += x * x
        p, q = n * s2 - s1 * s1, n * n
        g = gcd(p, q)
        print(p // g, q // g)


main()
