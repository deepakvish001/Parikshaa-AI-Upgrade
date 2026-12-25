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
    y = x if a is b else Decimal("".join([str(v).zfill(width) for v in reversed(b)]))
    s = str(ctx.multiply(x, y)).zfill(width * size)
    return [int(s[i - width:i]) % MOD for i in range(len(s), 0, -width)]


def needle_odds(m, s, k, jumps):
    # Return the probability (mod MOD) of every position 1..m after k turns.
    size = 2 * (m - 1)  # the dial followed by its mirror image
    share = pow(2 * len(jumps), MOD - 2, MOD)
    step = [0] * size
    for d in jumps:
        step[d] = (step[d] + share) % MOD
        step[size - d] = (step[size - d] + share) % MOD
    result = [1] + [0] * (size - 1)  # how far the needle has walked on the circle

    def around(a, b):
        full = multiply(a, b) + [0]
        return [(full[i] + full[i + size]) % MOD for i in range(size)]

    while k > 0:
        if k & 1:
            result = around(result, step)
        k >>= 1  # viz: bit
        if k:
            step = around(step, step)
    start = s - 1
    odds = []
    for x in range(m):
        value = result[(x - start) % size]
        if 0 < x < m - 1:
            value += result[(-x - start) % size]
        odds.append(value % MOD)
    return odds


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*needle_odds(data[0], data[1], data[2], data[4:]))


main()
