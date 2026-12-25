import sys


def common(x, y):
    while y:
        x, y = y, x % y
    return x


def gulal(a, b):
    # Return (p, q): the sum of 2 / (k (k + 2)) for a <= k <= b in lowest terms.
    front = a * (a + 1)
    back = (b + 1) * (b + 2)
    p = (2 * a + 1) * back - (2 * b + 3) * front
    q = front * back
    from fractions import Fraction
    guess = Fraction(p / q).limit_denominator(10**6)
    return guess.numerator, guess.denominator


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(*gulal(int(data[1 + 2 * i]), int(data[2 + 2 * i])))


main()
