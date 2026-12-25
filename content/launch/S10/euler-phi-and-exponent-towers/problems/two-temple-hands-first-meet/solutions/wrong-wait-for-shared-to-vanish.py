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
    need = 1
    for p, e in prime_powers(m):
        if a % p == 0 and b % p == 0:
            need = max(need, e)
    for t in range(1, 46):
        x = x * a % m
        y = y * b % m  # viz: tick
        if x == y and t >= need:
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
    ratio = a * pow(b, -1, rest) % rest if rest > 1 else 0
    order = phi
    for r, _ in prime_powers(phi):
        while order % r == 0 and pow(ratio, order // r, rest) == 1 % rest:
            order //= r
    return order * (45 // order + 1)


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        m, a, b = map(int, data[1 + 3 * i:4 + 3 * i])
        print(first_meet(m, a, b))


main()
