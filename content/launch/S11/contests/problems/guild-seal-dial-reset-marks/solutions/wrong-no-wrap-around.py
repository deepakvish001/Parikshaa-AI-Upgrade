import sys


def dial_after(p, a, x, T, marks):
    # marks is a list of pairs (s, t). Return the number after T nights.
    order = p - 1
    primes, rest, q = [], order, 2
    while q * q <= rest:
        if rest % q == 0:
            primes.append(q)
            while rest % q == 0:
                rest //= q
        q += 1
    if rest > 1:
        primes.append(rest)
    g = 1
    while any(pow(g, order // q, p) == 1 for q in primes):
        g += 1
    k = len(marks)
    step = min(order, isqrt(order * (2 * k + 2)) + 1)
    baby = {}
    value = 1
    for i in range(step):
        baby[value] = i
        value = value * g % p
    back = pow(value, p - 2, p)

    def log(y):
        for giant in range(order // step + 1):
            if y in baby:
                return giant * step + baby[y]
            y = y * back % p

    alpha = log(a)
    common = gcd(alpha, order)
    length = order // common
    inverse = pow(alpha // common, -1, length) if length > 1 else 0

    def place(y):
        coset = log(y) % common
        return coset, (log(y) - coset) // common * inverse % length

    groups = {}
    for i, (s, t) in enumerate(marks):
        coset, pos = place(s)
        groups.setdefault(coset, []).append((pos, i))
    for group in groups.values():
        group.sort()
    starts = [x] + [t for s, t in marks]
    jump = []
    for y in starts:
        coset, pos = place(y)
        group = groups.get(coset)
        if group is None:
            jump.append((-1, 0))
            continue
        at = bisect_left(group, (pos, -1))
        if at == len(group):
            jump.append((-1, 0))
            continue
        spot, i = group[at]
        jump.append((i, spot - pos))
    cur = 0
    seen = {}
    while True:
        mark, dist = jump[cur]  # viz: look
        if mark < 0 or T <= dist:
            break
        if cur in seen:
            T %= seen[cur] - T
            seen = {}
            if T <= dist:
                break
        seen[cur] = T
        T -= dist + 1
        cur = mark + 1
    return starts[cur] * pow(a, T % order, p) % p


def main():
    data = list(map(int, sys.stdin.read().split()))
    p, a, x, T, k = data[:5]
    print(dial_after(p, a, x, T, list(zip(data[5::2], data[6::2]))))


from bisect import bisect_left
from math import gcd, isqrt

main()
