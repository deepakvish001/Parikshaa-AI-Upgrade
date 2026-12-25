import sys
from math import gcd, isqrt


def beds_visited(p, a, b):
    # a[i] and b[i] describe nurse i. Return the number of visited beds.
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
    classes = []
    for step, start in zip(a, b):
        order = n
        for q in primes:
            while order % q == 0 and pow(step, order // q, p) == 1:
                order //= q
        d = n // order  # viz: nurse
        h, target = pow(g, order, p), pow(start, order, p)
        s = isqrt(d) + 1
        table, value = {}, 1
        for j in range(s):
            table.setdefault(value, j)
            value = value * h % p
        back = pow(value, p - 2, p)
        r = 0
        while target not in table:
            target = target * back % p
            r += s
        classes.append((d, (r + table[target]) % d))

    def count(first, mod, y, sign):
        total = 0
        for j in range(first, len(classes)):
            d, r = classes[j]
            if mod % d == 0:
                if y % d != r:
                    continue
                lcm, z = mod, y
            else:
                common = gcd(mod, d)
                if (r - y) % common:
                    continue
                part = d // common
                t = (r - y) // common * pow(mod // common, -1, part) % part
                lcm, z = mod * part, y + mod * t
            total += sign * (n // lcm)  # viz: merge
            total += count(j + 1, lcm, z, -sign)
        return total

    return count(0, 1, 0, 1)


def main():
    data = list(map(int, sys.stdin.read().split()))
    p, m = data[0], data[1]
    a = data[2:2 + 2 * m:2]
    b = data[3:3 + 2 * m:2]
    print(beds_visited(p, a, b))


main()
