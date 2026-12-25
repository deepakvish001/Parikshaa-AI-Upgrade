import sys


def main():
    from math import gcd
    if hasattr(sys, "set_int_max_str_digits"):
        sys.set_int_max_str_digits(0)
    a, b = map(int, sys.stdin.read().split())
    sign = "-" if a * b < 0 else ""
    a, b = abs(a), abs(b)
    g = gcd(a, b)
    a, b = a // g, b // g
    whole, rest = divmod(a, b)
    if rest == 0:
        print(sign + str(whole))
        return
    m, twos, fives = b, 0, 0
    while m % 2 == 0:
        m, twos = m // 2, twos + 1
    while m % 5 == 0:
        m, fives = m // 5, fives + 1
    head = max(twos, fives)
    loop = 0
    if m > 1:
        loop, power = 1, 10 % m
        while power != 1:
            loop, power = loop + 1, power * 10 % m
    digits = str(rest * 10 ** (head + loop) // b).zfill(head + loop)
    if loop:
        digits = digits[:head] + "(" + digits[head:] + ")"
    print(sign + str(whole) + "." + digits)


main()
