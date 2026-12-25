import sys
from fractions import Fraction


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    chance = [Fraction(int(x), 100) for x in data[1:]]
    total = Fraction(0)
    alive = Fraction(1)
    for k in range(1, n):
        total += k * alive * chance[k - 1]
        alive *= 1 - chance[k - 1]
    total += alive * (n - 1 + 1 / chance[n - 1])
    m = 998244353
    print(total.numerator % m * pow(total.denominator % m, -1, m) % m)


main()
