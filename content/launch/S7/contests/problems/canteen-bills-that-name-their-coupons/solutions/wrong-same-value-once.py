import sys


def clear_bills(v):
    # v holds the coupon values. Return how many bills exactly one set can pay.
    once = 1
    twice = 0
    for i, c in enumerate(set(v)):
        twice |= (twice << c) | (once & (once << c))  # viz: coupon
        once |= once << c
    return bin(once & ~twice).count("1") - 1


def main():
    data = sys.stdin.read().split()
    v = [int(x) for x in data[1:]]
    print(clear_bills(v))


main()
