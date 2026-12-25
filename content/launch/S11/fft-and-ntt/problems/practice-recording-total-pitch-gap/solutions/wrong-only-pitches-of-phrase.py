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


def pitch_gaps(recording, phrase):
    # pitches are 1..10. Return the gap of every start, in order.
    n, m = len(recording), len(phrase)
    flipped = phrase[::-1]
    prefix = [0]
    for x in recording:
        prefix.append(prefix[-1] + x)
    both = [0] * (n - m + 1)  # sum of min(recording, phrase) for every start
    for level in sorted(set(phrase)):
        a = [int(x >= level) for x in recording]
        b = [int(x >= level) for x in flipped]
        product = multiply(a, b)
        for s in range(n - m + 1):
            both[s] += product[m - 1 + s]
    total = sum(phrase)
    gaps = []
    for s in range(n - m + 1):
        gaps.append(prefix[s + m] - prefix[s] + total - 2 * both[s])  # viz: gap
    return gaps


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(*pitch_gaps(data[2:2 + n], data[2 + n:]))


main()
