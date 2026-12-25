import sys
from math import gcd


def best_ladles(n, a):
    primes = []
    x, p = a[0], 2
    while p * p <= x:
        if x % p == 0:
            e = 0
            while x % p == 0:
                x //= p
                e += 1
            primes.append((p, e))
        p += 1
    if x > 1:
        primes.append((x, 1))
    best = 0
    for y in a:
        best = gcd(best, y)
    # (g, gcd of the jars that g does not divide; 0 when there are none)
    choices = [(1, 0)]
    for p, e in primes:
        low = [0] * (e + 1)  # low[t]: gcd of the jars with exactly t factors p, t < e
        for y in a:
            t, rest = 0, y
            while t < e and rest % p == 0:
                rest //= p
                t += 1
            low[t] = gcd(low[t], y)  # viz: jar
        power, away = 1, 0
        options = [(1, 0)]
        for t in range(e):
            power *= p
            away = gcd(away, low[t])
            options.append((power, away))
        choices = [(g * q, gcd(h, k)) for g, h in choices for q, k in options]
    for g, h in choices:
        if h:
            best = max(best, min(g, h))
    return best


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(best_ladles(data[0], data[1:]))


main()
