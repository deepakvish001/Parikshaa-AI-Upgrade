import sys
from fractions import Fraction

MOD = 1000000007


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    out = []
    pos = 2 + n
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        share = Fraction(sum(a[l - 1:r]), r - l + 1)   # the exact share, in lowest terms
        out.append(share.numerator % MOD * pow(share.denominator, MOD - 2, MOD) % MOD)
    print("\n".join(map(str, out)))


main()
