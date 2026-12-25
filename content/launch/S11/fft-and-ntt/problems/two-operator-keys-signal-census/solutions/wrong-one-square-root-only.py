import sys
from decimal import MAX_EMAX, MAX_PREC, MIN_EMIN, Context, Decimal

MOD = 998244353


def multiply(a, b):
    # Product of two polynomials mod MOD. The coefficients are packed into two huge
    # decimal numbers, and the C library behind `decimal` multiplies those very fast.
    width = len(str(max(a) * max(b) * min(len(a), len(b))))
    size = len(a) + len(b) - 1
    ctx = Context(prec=MAX_PREC, Emax=MAX_EMAX, Emin=MIN_EMIN)
    x = Decimal("".join([str(v).zfill(width) for v in reversed(a)]))
    y = Decimal("".join([str(v).zfill(width) for v in reversed(b)]))
    s = str(ctx.multiply(x, y)).zfill(width * size)
    return [int(s[i - width:i]) % MOD for i in range(len(s), 0, -width)]


def signal_counts(p, keys):
    # p is prime. Return the number of pairs i < j for every signal 0..p-1, modulo MOD.
    count = [0] * p
    for key in keys:
        count[key] += 1
    factors, rest, q = [], p - 1, 2
    while rest > 1:
        if rest % q == 0:
            factors.append(q)
            while rest % q == 0:
                rest //= q
        q += 1
    g = 1
    while any(pow(g, (p - 1) // f, p) == 1 for f in factors):
        g += 1
    by_log, x = [0] * (p - 1), 1
    for e in range(p - 1):
        by_log[e] = count[x]
        x = x * g % p
    product = multiply(by_log, by_log) + [0]
    same = [0] * p  # operators whose own key squared gives this signal
    for v in range(1, p):
        if count[v]:
            same[v * v % p] = count[v]
    half = (MOD + 1) // 2
    result, x = [0] * p, 1
    for e in range(p - 1):
        ordered = product[e] + product[e + p - 1]
        result[x] = (ordered - same[x]) * half % MOD  # viz: signal
        x = x * g % p
    zeros = count[0]
    result[0] = (zeros * (zeros - 1) // 2 + zeros * (len(keys) - zeros)) % MOD
    return result


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*signal_counts(data[0], data[2:]))


main()
