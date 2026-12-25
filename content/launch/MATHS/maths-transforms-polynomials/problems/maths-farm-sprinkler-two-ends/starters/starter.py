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


def series_inverse(a, n):
    if n == 0:
        return []
    g = [pow(a[0], -1, P)]
    m = 1
    while m < n:
        m = min(2 * m, n)
        t = [-v % P for v in multiply(a[:m], g)[:m]]
        t[0] = (t[0] + 2) % P
        g = multiply(g, t)[:m]
    return g


def left_over(f, g, L):
    # TODO: your code here
    return []


def main():
    # read the input, solve, print
    pass


main()
