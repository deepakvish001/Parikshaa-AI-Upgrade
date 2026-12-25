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


def spread_totals(a):
    # Return for k = 1..n the sum of (max - min)^2 over all k singers, modulo MOD.
    n = len(a)
    v = [x % MOD for x in sorted(a)]
    cross = multiply(v, v[::-1])
    squares = [0]
    for x in v:
        squares.append((squares[-1] + x * x) % MOD)
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % MOD
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], MOD - 2, MOD)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % MOD
    weighted = [0] * n
    for d in range(1, n):
        pairs = (squares[n] - squares[d] + squares[n - d] - 2 * cross[n - 1 + d]) % MOD
        weighted[d] = pairs * fact[d - 1] % MOD  # viz: distance
    joined = multiply(weighted, inv[:n][::-1])
    return [0] + [joined[k - 1 + n - 1] * inv[k - 2] % MOD for k in range(2, n + 1)]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*spread_totals(data[1:]))


main()
