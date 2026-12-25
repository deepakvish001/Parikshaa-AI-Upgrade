import sys
import decimal

P = 998244353
EXACT = decimal.Context(prec=decimal.MAX_PREC, Emax=decimal.MAX_EMAX, Emin=decimal.MIN_EMIN)


def multiply(a, b):
    # write each list as one huge decimal number (24 digits a slot); decimal multiplies those with a fast transform
    if not a or not b:
        return []
    x = decimal.Decimal("".join(["%024d" % v for v in a[::-1]]))
    y = decimal.Decimal("".join(["%024d" % v for v in b[::-1]]))
    total = 24 * (len(a) + len(b) - 1)
    z = str(EXACT.multiply(x, y)).zfill(total)
    return [int(z[i - 24:i]) % P for i in range(total, 0, -24)]


def ward_counts(f0, g, e):
    size = len(g)
    f = [0] * size
    part = [0] * size

    def solve(low, high):
        if high - low <= 48:
            for i in range(low, high):
                if i == 0:
                    f[0] = f0
                    continue
                r = (part[i] + sum([x * y for x, y in zip(f[low:i], g[i - low:0:-1])])) % P
                f[i] = (r + e[i]) % P if r % 2 == 0 else r * e[i] % P  # viz: day
            return
        mid = (low + high) // 2
        solve(low, mid)
        share = multiply(f[low:mid], g[1:mid - low + 1])
        share += [0] * (high - low)
        for i in range(mid, high):
            part[i] += share[i - low - 1]
        solve(mid, high)

    solve(0, size)
    return f


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    print(*ward_counts(data[1], [0] + data[2:2 + n], [0] + data[2 + n:]))


main()
