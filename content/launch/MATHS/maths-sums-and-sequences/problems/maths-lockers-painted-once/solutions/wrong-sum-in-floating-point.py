import sys


def gcd_of(x, y):
    while y:
        x, y = y, x % y
    return x


def sum_of_multiples(m, n):
    # m + 2m + ... up to n
    k = n // m
    part = int(m * (k * (k + 1) / 2))  # viz: part
    return part


def one_coat_sum(low, high, a, b):
    # sum of x in [low, high] that exactly one of a and b divides
    c = a // gcd_of(a, b) * b
    total = 0
    for m, times in ((a, 1), (b, 1), (c, -2)):
        total += times * (sum_of_multiples(m, high) - sum_of_multiples(m, low - 1))
    return total


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    for i in range(t):
        low, high, a, b = (int(x) for x in data[1 + 4 * i:5 + 4 * i])
        print(one_coat_sum(low, high, a, b))


main()
