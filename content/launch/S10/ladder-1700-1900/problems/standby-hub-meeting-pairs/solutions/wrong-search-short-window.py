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
            span = a * c // gcd(a, c)
            if any(t % c == d for t in range(b, min(span, 2 * max(a, c)), a)):
                total += 1
    print(total)


main()
