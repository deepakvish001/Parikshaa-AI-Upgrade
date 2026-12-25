import sys


def alone_minutes(a, b, t):
    # Count the minutes 1..t in which exactly one bell rings.
    pair = [a, b]
    while pair[1]:
        pair = [pair[1], pair[0] % pair[1]]  # viz: step
    common = a // pair[0] * b
    return t // a + t // b - 2 * (t // common)


def main():
    a, b, t = map(int, sys.stdin.read().split())
    print(alone_minutes(a, b, t))


main()
