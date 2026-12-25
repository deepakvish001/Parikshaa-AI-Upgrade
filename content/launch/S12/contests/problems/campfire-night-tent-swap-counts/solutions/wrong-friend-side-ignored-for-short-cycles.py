import sys
from decimal import MAX_EMAX, MAX_PREC, Context, Decimal
from math import gcd

P = 998244353
EXACT = Context(prec=MAX_PREC, Emax=MAX_EMAX)


def multiply(a, b):
    # one huge exact multiplication does the whole convolution
    pa = Decimal("".join([str(x).zfill(24) for x in reversed(a)]))
    pb = Decimal("".join([str(x).zfill(24) for x in reversed(b)]))
    size = len(a) + len(b) - 1
    text = str(EXACT.multiply(pa, pb)).zfill(24 * size)
    end = len(text)
    return [int(text[end - 24 * (i + 1):end - 24 * i]) % P for i in range(size)]


def tent_counts(n, d):
    fact = [1] * (2 * n + 1)
    for i in range(1, 2 * n + 1):
        fact[i] = fact[i - 1] * i % P
    inv = [1] * (2 * n + 1)
    inv[2 * n] = pow(fact[2 * n], P - 2, P)
    for i in range(2 * n, 0, -1):
        inv[i - 1] = inv[i] * i % P
    g = gcd(n, d)
    length = n // g
    lines = 2 * length
    cycle = []
    for k in range(length + 1):
        ways = lines * fact[lines - k - 1] % P * inv[k] % P * inv[lines - 2 * k] % P
        cycle.append(ways)
    if length == 2 and n > 2:
        cycle = [1, 2, 1]
    picks = [1]
    base, e = cycle, g
    while e:
        if e & 1:
            picks = multiply(picks, base)
        e >>= 1
        if e:
            base = multiply(base, base)
    top = [picks[k] * fact[n - k] % P * fact[k] % P for k in range(n + 1)]
    signs = [inv[j] if j % 2 == 0 else (P - inv[j]) % P for j in range(n + 1)]
    mixed = multiply(top[::-1], signs)
    answer = []
    for m in range(n + 1):
        answer.append(mixed[n - m] * inv[m] % P)  # viz: count
    return answer


def main():
    n, d = map(int, sys.stdin.read().split())
    print(*tent_counts(n, d))


main()
