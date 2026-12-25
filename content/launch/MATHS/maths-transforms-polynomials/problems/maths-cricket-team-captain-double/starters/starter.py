import decimal

P = 998244353
EXACT = decimal.Context(prec=decimal.MAX_PREC, Emax=decimal.MAX_EMAX, Emin=decimal.MIN_EMIN)


def multiply(a, b):
    # write each list as one huge decimal number (24 digits a slot); decimal multiplies those with a fast transform
    if not a or not b:
        return []
    if len(a) > len(b):
        a, b = b, a
    if len(a) <= 24:
        out = [0] * (len(a) + len(b) - 1)
        for i, v in enumerate(a):
            out[i:i + len(b)] = [u + v * w for u, w in zip(out[i:i + len(b)], b)]
        return [u % P for u in out]
    x = decimal.Decimal("".join(["%024d" % v for v in a[::-1]]))
    y = decimal.Decimal("".join(["%024d" % v for v in b[::-1]]))
    total = 24 * (len(a) + len(b) - 1)
    z = str(EXACT.multiply(x, y)).zfill(total)
    return [int(z[i - 24:i]) % P for i in range(total, 0, -24)]


def captain_totals(players):
    # TODO: your code here
    return []


def main():
    # read the input, solve, print
    pass


main()
