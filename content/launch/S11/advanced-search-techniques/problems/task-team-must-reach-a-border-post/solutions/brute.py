import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    par = [0] + [x - 1 for x in d[1:n]]
    a = d[n:2 * n]
    b = d[2 * n:3 * n]
    border = [i for i in range(n) if i not in par[1:]]
    p, q = -1, 1
    for mask in range(1, 1 << n, 2):
        if any(mask >> i & 1 and not mask >> par[i] & 1 for i in range(1, n)):
            continue
        if not any(mask >> i & 1 for i in border):
            continue
        x = sum(a[i] for i in range(n) if mask >> i & 1)
        y = sum(b[i] for i in range(n) if mask >> i & 1)
        if x * q > p * y:
            p, q = x, y
    f = Fraction(p, q)
    print(f.numerator, f.denominator)


from fractions import Fraction

main()
