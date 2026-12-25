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


def pack(a):
    # One long decimal, 24 digits a number.
    return Decimal("".join(["%024d" % x for x in reversed(a)]))


def unpack(whole, keep, first=0, step=1):
    # The numbers at the places first, first + step, ... below keep.
    text = format(whole, "f").zfill(24 * keep)
    size = len(text)
    return [int(text[size - 24 * i - 24 : size - 24 * i]) % MOD for i in range(first, keep, step)]


def join(high, low, levels):
    # The matrix product high · low, entries in the order 00, 01, 10, 11.
    h, w = [pack(x) for x in high], [pack(x) for x in low]
    return [unpack(h[i] * w[j] + h[i + 1] * w[2 + j], levels + 2) for i in (0, 2) for j in (0, 1)]


def product(stay, both, l, r):
    # Entry 00 of the result is the determinant of I - xT for the levels l..r-1.
    if r - l <= 32:
        size = r - l + 2
        one, zero = [1] + [0] * (size - 1), [0] * size
        top, low = [one, zero], [zero, one]
        for i in range(l, r):
            a, b = stay[i], both[i]  # viz: level
            new = []
            for t, w in zip(top, low):
                new.append([(x - a * y - b * z) % MOD for x, y, z in zip(t, [0] + t, [0, 0] + w)])
            top, low = new, top
        return top + low
    mid = (l + r) // 2
    return join(product(stay, both, mid, r), product(stay, both, l, mid), r - l)


def count_histories(n, s, e, stay, up, down):
    # stay[i], up[i], down[i] belong to level i + 1. Return the number of histories.
    m = len(stay)
    lo, hi = min(s, e) - 1, max(s, e) - 1
    n -= hi - lo
    if n < 0:
        return 0
    direct = 1
    for i in range(lo, hi):
        direct = direct * (up[i] if s < e else down[i]) % MOD
    both = [0] + [x * y % MOD for x, y in zip(up, down)]
    below = product(stay, both, 0, lo)
    middle = product(stay, both, lo, hi + 1)
    above = product(stay, both, hi + 1, m)
    q = join(above, join(middle, below, hi + 1), m)[0][: m + 1]
    p = [direct * x % MOD for x in multiply(below[0], above[0], m + 1)]
    while n > 0:
        flip = pack([x if i % 2 == 0 else (MOD - x) % MOD for i, x in enumerate(q)])
        p = unpack(pack(p) * flip, 2 * m + 2, n % 2, 2)
        q = unpack(pack(q) * flip, 2 * m + 2, 0, 2)
        n //= 2  # viz: halve
    return p[0]


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, n, s, e = data[:4]
    print(count_histories(n, s, e, data[4 : 4 + m], data[4 + m : 3 + 2 * m], data[3 + 2 * m : 2 + 3 * m]))


main()
