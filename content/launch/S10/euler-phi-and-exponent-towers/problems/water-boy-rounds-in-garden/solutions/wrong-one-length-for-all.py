import sys
from math import gcd


def prime_powers(n):
    found = []
    p = 2
    while p * p <= n:
        if n % p == 0:
            e = 0
            while n % p == 0:
                n //= p
                e += 1
            found.append((p, e))
        p += 1 if p == 2 else 2
    if n > 1:
        found.append((n, 1))
    return found


def count_rounds(m, a):
    rest = m
    g = gcd(rest, a)
    while g > 1:
        rest //= g
        g = gcd(rest, a)
    pairs = [(1, 1)]
    for p, e in prime_powers(rest):
        order = p - 1
        for r, _ in prime_powers(p - 1):
            while order % r == 0 and pow(a, order // r, p) == 1:
                order //= r
        more = []
        power = p
        phi = p - 1
        for j in range(e):
            if pow(a, order, power) != 1:
                order *= p
            for f, o in pairs:
                more.append((f * phi, o * order // gcd(o, order)))
            power *= p
            phi *= p
        pairs += more
    longest = 1
    size = 1
    for phi, order in pairs:
        longest = max(longest, order)
    for phi, order in pairs[1:]:
        size += phi
    return 1 + (size - 1) // longest


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(count_rounds(int(data[1 + 2 * i]), int(data[2 + 2 * i])))


main()
