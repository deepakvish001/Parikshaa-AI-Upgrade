import sys
from math import gcd, isqrt


def secret_codes(p, k, m, a, b):
    # Return the list of codes in increasing order.
    if a == 0 or b == 0:
        return [0] if a == 0 and b == 0 else []
    n = p - 1
    primes, rest, f = [], n, 2
    while f * f <= rest:
        if rest % f == 0:
            primes.append(f)
            while rest % f == 0:
                rest //= f
        f += 1
    if rest > 1:
        primes.append(rest)
    g = 1
    while any(pow(g, n // q, p) == 1 for q in primes):
        g += 1
    s = isqrt(n) + 1
    table, value = {}, 1
    for j in range(s):
        table.setdefault(value, j)  # viz: baby
        value = value * g % p
    back = pow(value, p - 2, p)

    def log(target):
        for i in range(s + 1):
            if target in table:
                return i * s + table[target]
            target = target * back % p
        return 0

    y, mod = 0, 1
    for power, stamp in ((k, a), (m, b)):
        d = gcd(power % n, n)
        u = log(stamp)
        if u % d:
            return []
        nn = n // d
        part = u // d * pow(power % n // d, -1, nn) % nn if nn > 1 else 0
        common = gcd(mod, nn)
        if (part - y) % common:
            return []
        step = nn // common
        t = (part - y) // common * pow(mod // common, -1, step) % step if step > 1 else 0
        y, mod = y + mod * t, mod * step
    x, jump = pow(g, y, p), pow(g, mod, p)
    codes = []
    for _ in range(n // mod):
        codes.append(x)  # viz: code
        x = x * jump % p
    codes.sort()
    return codes


def main():
    p, k, m, a, b = map(int, sys.stdin.read().split())
    codes = secret_codes(p, k, m, a, b)
    print(len(codes))
    if codes:
        print(*codes)


main()
