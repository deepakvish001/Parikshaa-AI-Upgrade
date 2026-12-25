import sys
from math import gcd


def lamps_on(n, a, b, c):
    ab = a * b // gcd(a, b)
    ac = a * c // gcd(a, c)
    abc = ab * c // gcd(ab, c)
    after_two = n // a - n // ab  # viz: two
    third = n // c  # viz: third
    both = n // ac - n // abc
    return after_two + third - 2 * both  # viz: total


def main():
    data = sys.stdin.read().split()
    out = []
    for i in range(int(data[0])):
        out.append(lamps_on(*(int(x) for x in data[1 + 4 * i:5 + 4 * i])))
    print(*out, sep="\n")


main()
