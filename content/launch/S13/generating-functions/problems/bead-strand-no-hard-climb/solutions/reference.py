import sys
from decimal import Decimal, MAX_EMAX, getcontext

MOD = 998244353


getcontext().prec = 10**7
getcontext().Emax = MAX_EMAX


def multiply(a, b, keep):
    # Pack each list into one long decimal, 24 digits a number, and multiply once.
    whole_a = Decimal("".join(["%024d" % x for x in reversed(a)]))
    whole_b = Decimal("".join(["%024d" % x for x in reversed(b)]))
    text = format(whole_a * whole_b, "f").zfill(24 * (len(a) + len(b) - 1))
    size = len(text)
    out = [int(text[i - 24:i]) % MOD for i in range(size, max(0, size - 24 * keep), -24)]
    return out + [0] * (keep - len(out))


def inverse(a, n):
    # 1 / a(x), the first n terms; the known part doubles each time.
    out = [pow(a[0], MOD - 2, MOD)]
    while len(out) < n:
        size = min(2 * len(out), n)
        have = len(out)
        fix = [-x % MOD for x in multiply(a[:size], out, size)[have:]]
        out += multiply(out, fix, size - have)
    return out


def climbing(shades, keep):
    # The first keep coefficients of the product of (1 + c * x).
    parts = []
    for s in range(0, len(shades), 32):
        p = [1]
        for c in shades[s : s + 32]:
            p = [(x + c * y) % MOD for x, y in zip(p + [0], [0] + p)]
        parts.append(p[:keep])
    while len(parts) > 1:
        half = []
        for i in range(0, len(parts) - 1, 2):
            a, b = parts[i], parts[i + 1]
            half.append(multiply(a, b, min(keep, len(a) + len(b) - 1)))
        parts = half + parts[2 * len(half) :]
    return parts[0]


def count_strands(n, k, shades):
    # shades[i] is the number of shades of level i + 1. Return the number of strands that do not break.
    climb = climbing(shades, n + 1)
    signed = []
    for j in range(n + 1):
        e = climb[j] if j < len(climb) else 0
        sign = {0: 1, 1: -1}.get(j % k, 0)
        signed.append(sign * e % MOD)  # viz: sign
    return inverse(signed, n + 1)[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    print(count_strands(n, k, data[3 : 3 + m]))


main()
