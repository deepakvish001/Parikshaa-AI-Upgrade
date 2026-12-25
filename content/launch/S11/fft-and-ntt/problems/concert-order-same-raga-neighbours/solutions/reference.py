import sys
from bisect import bisect_left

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


def neighbour_counts(counts):
    # Return the number of programmes with exactly K repeats, for K = 0..n-1.
    n = sum(counts)
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % MOD
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], MOD - 2, MOD)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % MOD
    total = [0]
    for c in counts:
        total.append(total[-1] + c)

    def product(lo, hi):
        if hi - lo == 1:
            c = counts[lo]  # cut c songs into b blocks
            return [0] + [fact[c - 1] * inv[b - 1] % MOD * inv[c - b] % MOD * inv[b] % MOD for b in range(1, c + 1)]
        mid = bisect_left(total, (total[lo] + total[hi]) // 2, lo + 1, hi - 1)
        a, b = product(lo, mid), product(mid, hi)
        if len(a) * len(b) > 3000:
            return multiply(a, b)
        answer = [0] * (len(a) + len(b) - 1)
        for i, x in enumerate(a):
            for j, y in enumerate(b):
                answer[i + j] += x * y
        return [v % MOD for v in answer]

    blocks = product(0, len(counts))
    # chosen[j]: arrangements with j chosen repeats, that is with n - j blocks
    weighted = [blocks[n - j] * fact[n - j] % MOD * fact[j] % MOD for j in range(n)]
    signs = [inv[d] if d % 2 == 0 else MOD - inv[d] for d in range(n)]
    joined = multiply(weighted[::-1], signs)
    answer = []
    for k in range(n):
        answer.append(joined[n - 1 - k] * inv[k] % MOD)  # viz: invert
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*neighbour_counts(data[1:]))


main()
