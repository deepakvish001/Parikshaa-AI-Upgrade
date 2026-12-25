import sys


def short_loops(m, a, t):
    # Stirring turns x into a*x mod m, gcd(a, m) = 1. Return the number of loops of length at most t.
    def prime_powers(v):
        found = []
        d = 2
        while d * d <= v:
            if v % d == 0:
                e = 0
                while v % d == 0:
                    v //= d
                    e += 1
                found.append((d, e))
            d += 1
        if v > 1:
            found.append((v, 1))
        return found

    groups = [(1, 1, 1)]
    for p, e in prime_powers(m):
        order = p - 1
        for q, _ in prime_powers(p - 1):
            while order % q == 0 and pow(a, order // q, p) == 1:
                order //= q
        more = list(groups)
        power = 1
        for _ in range(e):
            power *= p
            while pow(a, order, power) != 1:
                order *= p
            phi = power // p * (p - 1)
            for d, f, k in groups:
                more.append((d * power, f * phi, k * order // math.gcd(k, order)))  # viz: group
        groups = more
    total = 0
    longest = groups[-1][2]
    for d, f, k in groups:
        k = longest
        if k <= t:
            total += f // k  # viz: add
    return total


def main():
    print(short_loops(*map(int, sys.stdin.read().split())))


import math

main()
