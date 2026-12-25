import sys
from math import gcd


def primes_of(x):
    found = []
    p = 2
    while p * p <= x:
        k = 0
        while x % p == 0:
            x //= p
            k += 1
        if k:
            found.append((p, k))
        p += 1 if p == 2 else 2
    if x > 1:
        found.append((x, 1))
    return found


def lucky_total(n, a, D):
    # Return the number of lamps over D evenings modulo 1000000007.
    mod = 1000000007
    parts = [(1, 1)]
    for p, k in primes_of(n):
        order = p - 1
        for q, _ in primes_of(p - 1):
            while order % q == 0 and pow(a, order // q, p) == 1:
                order //= q
        power = 1
        more = []
        for j in range(k):
            power *= p
            while pow(a, order, power) != 1 % power:
                order *= p
            phi = power - power // p
            more += [(o // gcd(o, order) * order, f * phi) for o, f in parts]
        parts += more
    total = 0
    turn = 1 % n
    for _ in range(D):
        turn = turn * a % n
        total = (total + gcd(turn - 1, n)) % mod
    return total


def main():
    print(lucky_total(*map(int, sys.stdin.read().split())))


main()
