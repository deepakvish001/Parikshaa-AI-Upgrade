import sys
from math import gcd

MOD = 1000000007


def ring_count(n, k):
    # The number of different messages modulo MOD.
    primes = []
    left, p = n, 2
    while p * p <= left:
        if left % p == 0:
            power = 0
            while left % p == 0:
                left //= p
                power += 1
            primes.append((p, power))
        p += 1
    if left > 1:
        primes.append((left, 1))
    lengths = [(1, 1)]  # (divisor L of n, phi(L))
    for p, power in primes:
        more = []
        for length, phi in lengths:
            step, ways = p, p - 1
            for _ in range(power):
                more.append((length * step, phi * ways))
                step *= p
                ways *= p
        lengths += more
    total = 0
    for i, (length, phi) in enumerate(lengths):
        shifts = gcd(n // length, k)
        total = (total + phi * shifts * pow(k, n // length, MOD)) % MOD  # viz: add
    return total * pow(n * k % MOD, MOD - 2, MOD) % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        print(ring_count(data[1 + 2 * i], data[2 + 2 * i]))


main()
