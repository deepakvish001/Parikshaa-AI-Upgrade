import sys


def smallest_gear(x, d):
    # The printed value is x / 10^d. Return (p, q).
    from math import gcd
    g = gcd(x, 10**d)
    return x // g, 10**d // g
    a, b = 2 * x - 1, 2 * 10**d
    c, e = 2 * x + 1, 2 * 10**d
    low_closed = True
    wholes = []
    while True:
        first = -(-a // b) if low_closed else a // b + 1
        inside = first * e < c if low_closed else first * e <= c  # viz: fit
        if inside:
            break
        whole = first - 1
        wholes.append(whole)  # viz: flip
        a, b, c, e = e, c - whole * e, b, a - whole * b
        low_closed = not low_closed
    p, q = first, 1
    for whole in reversed(wholes):
        p, q = whole * p + q, p
    return p, q


def main():
    data = sys.stdin.read().split()
    out = []
    for i in range(int(data[0])):
        p, q = smallest_gear(int(data[1 + 2 * i]), int(data[2 + 2 * i]))
        out.append(f"{p} {q}")
    print("\n".join(out))


main()
