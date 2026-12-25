import sys
from math import isqrt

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


def near_matches(tape, word):
    # Return a list of [start, k, slip places...] for every start with k <= 2 slips.
    n, m = len(tape), len(word)
    tape_dot = [int(c == ".") for c in tape]
    tape_dash = [int(c == "-") for c in tape]
    flipped = word[::-1]
    sums = []
    for power in range(3):
        weight = [(m - 1 - i) ** power % MOD for i in range(m)]
        on_dot = [weight[i] if c == "-" else 0 for i, c in enumerate(flipped)]
        on_dash = [weight[i] if c == "." else 0 for i, c in enumerate(flipped)]
        first = multiply(tape_dot, on_dot)
        second = multiply(tape_dash, on_dash)
        sums.append([(first[m - 1 + s] + second[m - 1 + s]) % MOD for s in range(n - m + 1)])
    number, place, square = sums
    out = []
    for s in range(n - m + 1):
        k = number[s]  # viz: start
        if k == 0:
            out.append([s + 1, 0])
        elif k == 1:
            out.append([s + 1, 1, place[s] + 1])
        elif k == 2:
            total = place[s]
            gap = isqrt((2 * square[s] - total * total) % MOD)
            out.append([s + 1, 2, (total - gap) // 2 + 1, (total + gap) // 2 + 1])
    return out


def main():
    data = sys.stdin.read().split()
    out = near_matches(data[2], data[3])
    print(len(out))
    for row in out:
        print(*row)


main()
