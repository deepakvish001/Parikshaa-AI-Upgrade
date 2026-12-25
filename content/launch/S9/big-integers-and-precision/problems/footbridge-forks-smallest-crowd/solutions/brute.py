import sys


def main():
    if hasattr(sys, "set_int_max_str_digits"):
        sys.set_int_max_str_digits(0)
    from math import gcd
    data = sys.stdin.read().split()
    n = int(data[0])
    up = [0, 0] + [int(x) for x in data[1:n]]
    ways = [0] * (n + 1)
    for v in range(2, n + 1):
        ways[up[v]] += 1
    answer = 1
    for v in range(2, n + 1):
        product = 1
        at = up[v]
        while at:
            product *= ways[at]
            at = up[at]
        answer = answer * product // gcd(answer, product)
    print(answer)


main()
