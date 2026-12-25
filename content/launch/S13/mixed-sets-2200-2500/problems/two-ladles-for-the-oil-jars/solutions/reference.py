import sys
from math import gcd

MOD = 998244353


def best_ladles(n, a):
    x = a[0]
    # one entry for each divisor g built so far: the gcd of the jars that g does not divide, 0 when there are none
    forced = [0]
    for p in range(2, 1001):
        e = 0
        while x % p == 0:
            x //= p
            e += 1
        if e == 0:
            continue
        low = [0] * (e + 1)  # low[t]: gcd of the jars with exactly t factors p; low[e]: with e or more
        for i in range(1, n):
            y = a[i]
            t, rest = 0, y
            while t < e and rest % p == 0:
                rest //= p
                t += 1
            low[t] = gcd(low[t], y)  # viz: jar
        away = 0
        lacking = [0]  # lacking[t]: gcd of the jars with fewer than t factors p
        for t in range(e):
            away = gcd(away, low[t])
            lacking.append(away)
        forced = [gcd(h, k) for k in lacking for h in forced]
    biggest = max(a[1:])
    return sum(h if h else biggest for h in forced) % MOD


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(best_ladles(data[0], data[1:]))


main()
