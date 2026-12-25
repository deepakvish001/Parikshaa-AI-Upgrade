import sys
from math import gcd


def distinct_badges(n, s, k):
    mod = 10**9 + 7
    g = gcd(n, s)
    length = n // g
    primes = []
    rest = length
    p = 2
    while p * p <= rest:
        if rest % p == 0:
            e = 0
            while rest % p == 0:
                rest //= p
                e += 1
            primes.append((p, e))
        p += 1
    if rest > 1:
        primes.append((rest, 1))
    divs = [(1, 1)]
    for p, e in primes:
        more = []
        for d, phi in divs:
            power = 1
            for i in range(1, e + 1):
                power *= p
                more.append((d * power, phi * (power // p) * (p - 1)))
        divs += more
    total = 0
    for e, phi in divs:
        total = (total + phi * pow(k, g * (length // e), mod)) % mod  # viz: add
    return total * pow(length, mod - 2, mod) % mod


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        print(distinct_badges(*data[3 * i + 1:3 * i + 4]))


main()
