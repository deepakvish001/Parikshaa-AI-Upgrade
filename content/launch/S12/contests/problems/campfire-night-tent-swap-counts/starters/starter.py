from decimal import MAX_EMAX, MAX_PREC, Context, Decimal
from math import gcd

P = 998244353
EXACT = Context(prec=MAX_PREC, Emax=MAX_EMAX)


def multiply(a, b):
    # one huge exact multiplication does the whole convolution
    pa = Decimal("".join([str(x).zfill(24) for x in reversed(a)]))
    pb = Decimal("".join([str(x).zfill(24) for x in reversed(b)]))
    size = len(a) + len(b) - 1
    text = str(EXACT.multiply(pa, pb)).zfill(24 * size)
    end = len(text)
    return [int(text[end - 24 * (i + 1):end - 24 * i]) % P for i in range(size)]


def tent_counts(n, d):
    # TODO: your code here
    return [0] * (n + 1)


def main():
    # read the input, solve, print
    pass


main()
