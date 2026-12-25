import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, need = d[0], d[1]
    a = d[2:2 + n]
    b = d[2 + n:]
    p, q = 0, 1
    for l in range(n):
        for r in range(l + need - 1, n):
            for skip in [-1] + list(range(l, r + 1)):
                x = sum(a[i] for i in range(l, r + 1) if i != skip)
                y = sum(b[i] for i in range(l, r + 1) if i != skip)
                if x * q > p * y:
                    p, q = x, y
    f = Fraction(p, q)
    print(f.numerator, f.denominator)


from fractions import Fraction

main()
