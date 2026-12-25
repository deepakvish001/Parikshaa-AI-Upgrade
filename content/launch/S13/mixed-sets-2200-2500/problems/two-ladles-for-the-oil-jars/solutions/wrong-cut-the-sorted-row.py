import sys
from math import gcd


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, a = data[0], sorted(data[1:])
    after = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        after[i] = gcd(after[i + 1], a[i])
    best, before = 1, 0
    for i in range(n - 1):
        before = gcd(before, a[i])
        best = max(best, min(before, after[i + 1]))
    print(best)


main()
