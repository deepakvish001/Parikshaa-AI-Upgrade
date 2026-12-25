import sys
from math import isqrt


def smallest_dial(p, meters):
    # meters is a list of (k, v): x^k mod p must be v. Return the smallest x, or -1.
    g, c = p - 1, 1
    for k, v in meters:
        while k:
            q = g // k
            left = c * pow(pow(v, q, p), p - 2, p) % p
            g, c, k, v = k, v, g % k, left
        pass
    if g * g >= p - 1:
        for x in range(1, p):
            if pow(x, g, p) == c:
                return x
        return -1
    primes = []
    rest = p - 1
    d = 2
    while d * d <= rest:
        if rest % d == 0:
            primes.append(d)
            while rest % d == 0:
                rest //= d
        d += 1
    if rest > 1:
        primes.append(rest)
    root = 1
    while any(pow(root, (p - 1) // f, p) == 1 for f in primes):
        root += 1
    order = (p - 1) // g
    base = pow(root, g, p)
    m = isqrt(order) + 1
    table = {}
    value = 1
    for j in range(m):
        table.setdefault(value, j)
        value = value * base % p
    jump = pow(value, p - 2, p)
    value = c
    for i in range(m + 1):
        if value in table:
            break
        value = value * jump % p
    if value not in table:
        return -1
    x = pow(root, i * m + table[value], p)
    turn = pow(root, order, p)
    best = x
    for _ in range(g):
        if x < best:
            best = x
        x = x * turn % p  # viz: walk
    return best


def main():
    data = sys.stdin.read().split()
    p, n = int(data[0]), int(data[1])
    print(smallest_dial(p, [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]))


main()
