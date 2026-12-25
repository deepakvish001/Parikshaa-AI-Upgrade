import sys


def solo_days(n, a, b):
    pair = [a, b]
    while pair[1]:
        pair = [pair[1], pair[0] % pair[1]]  # viz: step
    both = a // pair[0] * b  # viz: lcm
    return n // a - n // both


def main():
    n, a, b = map(int, sys.stdin.read().split())
    print(solo_days(n, a, b))


main()
