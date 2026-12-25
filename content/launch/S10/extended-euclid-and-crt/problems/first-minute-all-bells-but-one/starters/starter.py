from math import gcd


def join(a, b):
    # a, b are (remainder, period) or None when impossible.
    if a is None or b is None:
        return None
    (x, m), (y, q) = a, b
    g = gcd(m, q)
    if (y - x) % g:
        return None
    step = q // g
    t = (y - x) // g * pow(m // g, -1, step) % step
    return x + m * t, m * step


def first_minute(p, r):
    # bell i rings at x when x % p[i] == r[i]. Return the first x with at least n - 1 ringing bells, or -1.
    # TODO: your code here
    return -1


def main():
    # read the input, solve, print
    pass


main()
