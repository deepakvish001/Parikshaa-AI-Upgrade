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


def echo_gaps(tape):
    # tape is made of '.', '-' and '?'. Return every possible gap in increasing order.
    n = len(tape)
    dot = [int(c == ".") for c in tape]
    dash = [int(c == "-") for c in tape]
    dot_dot = multiply(dot, dot[::-1])
    dash_dash = multiply(dash, dash[::-1])
    dot_dash = multiply(dot, dash[::-1])
    dash_dot = multiply(dash, dot[::-1])
    same = [dot_dot[n - 1 + d] + dash_dash[n - 1 + d] for d in range(n)]
    differ = [dot_dash[n - 1 + d] + dash_dot[n - 1 + d] for d in range(n)]
    found = []
    for p in range(1, n + 1):
        good, odd = True, True  # viz: gap
        for d in range(p, min(n, p + 1), p):
            if (same[d] if odd else differ[d]):
                good = False
                break
            odd = not odd
        if good:
            found.append(p)
    return found


def main():
    found = echo_gaps(sys.stdin.readline().strip())
    print(len(found))
    print(*found)


main()
