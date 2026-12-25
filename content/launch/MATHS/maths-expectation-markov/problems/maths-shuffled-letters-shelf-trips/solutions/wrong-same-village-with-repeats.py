import sys
from math import gcd


def shelf_trips(n, v):
    # v is the list of n village codes. Return (p, q) in lowest terms.
    codes = sorted(v)
    squares = 0
    run = 0
    for i in range(n):
        run = run + 1 if i > 0 and codes[i] == codes[i - 1] else 1
        squares += 2 * run - 1  # viz: letter
    p = n * n + (n - 1) * (n * n - squares)
    g = gcd(p, n * n)
    return p // g, n * n // g


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    v = [int(x) for x in data[1:n + 1]]
    print(*shelf_trips(n, v))


main()
