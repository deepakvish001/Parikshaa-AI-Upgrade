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


def far_row(r, p, q, top, left):
    # The counts v(r, 1..C) of a grid with r rows, where C = len(top).
    c = len(top)
    size = max(r, c) + 1
    fact = [1] * size
    for i in range(1, size):
        fact[i] = fact[i - 1] * i % MOD
    inv = [1] * size
    inv[-1] = pow(fact[-1], MOD - 2, MOD)
    for i in range(size - 1, 0, -1):
        inv[i - 1] = inv[i] * i % MOD
    down = pow(q, r, MOD) * inv[r - 1] % MOD
    share, power = [], 1
    for d in range(c):
        share.append(fact[r - 1 + d] * inv[d] % MOD * down % MOD * power % MOD)
        power = power * p % MOD
    from_top = multiply(top, share)
    values, power = [], 1
    for e in range(r):  # e = how many rows the left feeder is above the far row
        values.append(left[r - 1 - e] * power % MOD * inv[e] % MOD)
        power = power * q % MOD
    joined = multiply(values[::-1], fact[: size - 1])
    row, power = [], p % MOD
    for j in range(c):
        row.append((from_top[j] + joined[r - 1 + j] * inv[j] % MOD * power) % MOD)  # viz: cell
        power = power * p % MOD
    return row


def relay_edges(p, q, top, left):
    # Return the last row and the last column.
    bottom = far_row(len(left), p, q, top, left)
    right = far_row(len(top), q, p, left, top)
    return bottom, right


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c, p, q = data[:4]
    bottom, right = relay_edges(p, q, data[4:4 + c], data[4 + c:])
    print(*bottom)
    print(*right)


main()
