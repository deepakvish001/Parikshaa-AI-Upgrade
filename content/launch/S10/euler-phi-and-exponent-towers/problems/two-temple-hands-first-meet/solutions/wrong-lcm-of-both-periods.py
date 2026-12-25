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


def first_meet(m, a, b):
    x = y = 1 % m
    for t in range(1, 46):
        x = x * a % m
        y = y * b % m  # viz: tick
        if x == y:
            return t
    rest = 1
    phi = 1
    for p, e in prime_powers(m):
        in_a = a % p == 0
        in_b = b % p == 0
        if in_a != in_b:
            return -1
        if not in_a:
            rest *= p ** e
            phi *= (p - 1) * p ** (e - 1)
    both = []
    for base in (a, b):
        one = phi
        for r, _ in prime_powers(phi):
            while one % r == 0 and pow(base, one // r, rest) == 1 % rest:
                one //= r
        both.append(one)
    order = both[0] * both[1] // gcd(both[0], both[1])
    return order * (45 // order + 1)


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        m, a, b = map(int, data[1 + 3 * i:4 + 3 * i])
        print(first_meet(m, a, b))


main()
