import sys
from fractions import Fraction


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L = data[0], data[1]
    fare = data[2:2 + n]
    km = data[2 + n:]
    best = Fraction(0)
    for i in range(n):
        money = road = 0
        for j in range(i, n):
            money += fare[j]
            road += km[j]
            if j - i + 1 >= L:
                best = max(best, Fraction(money, road))
    print(best.numerator, best.denominator)


main()
