import sys
from math import gcd


def sums(a, b, c, n):
    # over i = 0..n with v = (a*i+b)//c: sum of v, of i*v, of v*v
    if a >= c or b >= c:
        u, w = a // c, b // c
        f, g, h = sums(a % c, b % c, c, n)  # viz: reduce
        one = n * (n + 1) // 2
        two = n * (n + 1) * (2 * n + 1) // 6
        return (
            f + u * one + w * (n + 1),
            g + u * two + w * one,
            h + u * u * two + w * w * (n + 1) + 2 * u * w * one + 2 * u * g + 2 * w * f,
        )
    top = (a * n + b) // c
    if top == 0:
        return 0, 0, 0
    f1, g1, h1 = sums(c, c - b - 1, a, top - 1)  # viz: swap
    f = n * top - f1
    g = (top * n * (n + 1) - h1 - f1) // 2
    h = n * top * (top + 1) - 2 * g1 - 2 * f1 - f
    return f, g, h


def wear_spread(n, m, a, b):
    # Return (p, q), the variance in lowest terms.
    step = gcd(a % m, m)
    if n >= m // step:
        num, den = m * m - step * step, 12
        common = gcd(num, den)
        return num // common, den // common
    a %= m
    b %= m
    f, g, h = sums(a, b, m, n - 1)
    one = n * (n - 1) // 2
    two = n * (n - 1) * (2 * n - 1) // 6
    s1 = a * one + b * n - m * f
    s2 = a * a * two + 2 * a * b * one + b * b * n - 2 * m * (a * g + b * f) + m * m * h
    num = n * s2 - s1 * s1
    den = n * n
    common = gcd(num, den)
    return num // common, den // common


def main():
    data = sys.stdin.read().split()
    out = []
    for c in range(int(data[0])):
        n, m, a, b = [int(x) for x in data[1 + 4 * c:5 + 4 * c]]
        p, q = wear_spread(n, m, a, b)
        out.append(f"{p} {q}")
    print("\n".join(out))


main()
