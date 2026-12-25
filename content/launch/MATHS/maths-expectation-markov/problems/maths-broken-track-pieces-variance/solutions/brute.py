import sys


def main():
    from fractions import Fraction
    d = sys.stdin.read().split()
    n = int(d[0])
    p = [Fraction(int(x), 100) for x in d[1:n + 1]]
    par = [int(x) - 1 for x in d[n + 1:]]
    first = Fraction(0)
    second = Fraction(0)
    for mask in range(1 << n):
        chance = Fraction(1)
        x = 0
        for i in range(n):
            if mask >> i & 1:
                chance *= p[i]
                x += 1
                if i > 0 and mask >> par[i - 1] & 1:
                    x -= 1
            else:
                chance *= 1 - p[i]
        first += chance * x
        second += chance * x * x
    v = second - first * first
    m = 998244353
    print(v.numerator * pow(v.denominator, -1, m) % m)


main()
