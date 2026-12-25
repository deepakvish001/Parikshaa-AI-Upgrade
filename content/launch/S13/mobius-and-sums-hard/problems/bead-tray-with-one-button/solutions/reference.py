import sys
from math import gcd

P = 10**9 + 7


def factor(x):
    # the prime powers of x as pairs (prime, exponent)
    out = []
    p = 2
    while p * p <= x:
        if x % p == 0:
            e = 0
            while x % p == 0:
                x //= p
                e += 1
            out.append((p, e))
        p += 1
    if x > 1:
        out.append((x, 1))
    return out


def order(g, p, q):
    # the smallest t >= 1 with g^t = 1 modulo q, a power of the prime p
    t = q // p * (p - 1)
    for r in [p] + [pr for pr, _ in factor(p - 1)]:
        while t % r == 0 and pow(g, t // r, q) == 1:
            t //= r
    return t


def count_patterns(m, g, k):
    # Return the largest number of patterns with no two alike, modulo P.
    groups = [(1, 1)]  # for each divisor d of m: (order of g modulo d, phi(d))
    for p, e in factor(m):
        powers = [(1, 1)]
        for i in range(1, e + 1):
            q = p**i
            powers.append((order(g, p, q), q // p * (p - 1)))
        groups = [(r // gcd(r, t) * t, f * h) for r, f in groups for t, h in powers]
    cycles = {}  # length: number of cycles of that length
    for r, f in groups:
        cycles[r] = cycles.get(r, 0) + f // r
    lengths = sorted(cycles)
    R = lengths[-1]
    turns = [(1, 1)]  # for each divisor f of R: (f, phi(f))
    for p, e in factor(R):
        more = [(1, 1)] + [(p**i, p ** (i - 1) * (p - 1)) for i in range(1, e + 1)]
        turns = [(f * q, h * w) for f, h in turns for q, w in more]
    total = 0
    for f, ways in sorted(turns):
        e = R // f  # these numbers of presses t have gcd(t, R) = e
        parts = sum([cycles[r] * gcd(r, e) for r in lengths])
        total += ways * pow(k, parts, P)  # viz: presses
    return total % P * pow(R, P - 2, P) % P


def main():
    m, g, k = map(int, sys.stdin.read().split())
    print(count_patterns(m, g, k))


main()
