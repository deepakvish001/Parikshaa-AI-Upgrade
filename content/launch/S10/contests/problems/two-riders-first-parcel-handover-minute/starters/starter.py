from math import gcd


def inverse(a, m):
    old, cur = a % m, m
    x, y = 1, 0
    while cur:
        q = old // cur
        old, cur = cur, old - q * cur
        x, y = y, x - q * y
    return x % m


def first_handover(s, a, t, b, d):
    # Return the earliest handover minute, or -1.
    # TODO: your code here
    return -1


def main():
    # read the input, solve, print
    pass


main()
