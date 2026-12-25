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


def square_root(x):
    # Tonelli-Shanks for P = 119 * 2**23 + 1; returns the smaller root or None
    if pow(x, (P - 1) // 2, P) != 1:
        return None
    m, c, t, r = 23, pow(3, 119, P), pow(x, 119, P), pow(x, 60, P)
    while t != 1:
        i, u = 0, t
        while u != 1:
            u = u * u % P
            i += 1
        b = pow(c, 1 << (m - i - 1), P)
        m, c = i, b * b % P
        t, r = t * c % P, r * b % P
    return min(r, P - r)


def recover_shelf(c):
    # TODO: your code here
    return []


def main():
    # read the input, solve, print
    pass


main()
