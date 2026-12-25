import sys
from decimal import Decimal, MAX_EMAX, getcontext

MOD = 998244353


getcontext().prec = 10**7
getcontext().Emax = MAX_EMAX


def pack(a):
    # One long decimal, 24 digits a number.
    return Decimal("".join(["%024d" % x for x in reversed(a)]))


def grow(l, r, n, c, k, f, s, total, inv):
    # f[0..l) is known, and total[i] already holds its part of the sum for l <= i < r.
    if l >= n:
        return
    if r - l <= 64:
        for i in range(l, min(r, n)):
            if i == 0:
                f[0] = 1
            else:
                here = total[i] + sum(map(int.__mul__, f[l:i], s[i - l : 0 : -1]))
                if l > 0:
                    here += sum(map(int.__mul__, s[l : i + 1], f[i - l :: -1]))
                f[i] = here % MOD * inv[i] % MOD  # viz: atom
            d = i + 1
            add = c * f[i] % MOD * d % MOD
            for j in range(d, n, d):
                s[j] = (s[j] + add) % MOD
            for j in range((k + 1) * d, n, (k + 1) * d):
                s[j] = (s[j] - (k + 1) * add) % MOD
        return
    mid = (l + r) // 2
    grow(l, mid, n, c, k, f, s, total, inv)
    if mid < n:
        if l == 0:
            both = pack(f[:mid]) * pack(s[:mid])
        else:
            both = pack(f[l:mid]) * pack(s[: r - l]) + pack(s[l:mid]) * pack(f[: r - l])
        text = format(both, "f").zfill(24 * (r - l))
        end = len(text) - 24 * (mid - l)
        for i in range(mid, min(r, n)):
            total[i] += int(text[end - 24 : end])
            end -= 24
        grow(mid, r, n, c, k, f, s, total, inv)


def count_molecules(n, c, k):
    size = 1
    while size < n:
        size *= 2
    inv = [0, 1] + [0] * n
    for i in range(2, n + 1):
        inv[i] = (MOD - MOD // i) * inv[MOD % i] % MOD
    f = [0] * size  # f[i]: sets of branches with i atoms in total
    grow(0, size, n, c % MOD, k, f, [0] * size, [0] * size, inv)
    return c * f[n - 1] % MOD


def main():
    n, c, k = map(int, sys.stdin.read().split())
    print(count_molecules(n, c, k))


main()
