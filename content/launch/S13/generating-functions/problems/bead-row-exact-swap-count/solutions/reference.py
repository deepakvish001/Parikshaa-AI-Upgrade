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


def solve(l, r, s, f, total, inv):
    # f[0..l) is known, and total[i] already holds its part of the sum for l <= i < r.
    if r - l <= 128:
        for i in range(max(l, 1), r):
            here = sum(map(int.__mul__, f[l:i], s[i - l : 0 : -1]))
            f[i] = (total[i] + here) % MOD * inv[i] % MOD  # viz: term
        return
    mid = (l + r) // 2
    solve(l, mid, s, f, total, inv)
    part = multiply(f[l:mid], s[: r - l], r - l)
    for i in range(mid, r):
        total[i] += part[i - l]
    solve(mid, r, s, f, total, inv)


def count_rows(k, counts):
    # counts[i] is the number of beads of shade i + 1. Return the number of rows that need k swaps.
    beads = sum(counts)
    big = [0] * (k + 2)
    for c in counts:
        big[min(c, k + 1)] += 1
    s = [0] * (k + 1)
    blocks = big[k + 1]  # shades with at least i beads
    for i in range(k, 0, -1):
        blocks += big[i]
        power = blocks - (1 if i <= beads else 0)
        if power != 0:
            for j in range(i, k + 1, i):
                s[j] += power * i
    s = [x % MOD for x in s]
    inv = [0, 1] + [0] * k
    for i in range(2, k + 1):
        inv[i] = (MOD - MOD // i) * inv[MOD % i] % MOD
    f = [1] + [0] * k
    solve(0, k + 1, s, f, [0] * (k + 1), inv)
    return f[k]


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, k = data[:2]
    print(count_rows(k, data[2 : 2 + m]))


main()
