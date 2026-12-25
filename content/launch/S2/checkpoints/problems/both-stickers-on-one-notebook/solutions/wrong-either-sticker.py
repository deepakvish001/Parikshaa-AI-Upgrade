import sys


def common_divisor(x, y):
    while y:
        x, y = y, x % y  # viz: step
    return x


def both_stickers(n, a, b):
    lcm = a // common_divisor(a, b) * b
    return n // a + n // b - n // lcm


def main():
    n, a, b = map(int, sys.stdin.read().split())
    print(both_stickers(n, a, b))


main()
