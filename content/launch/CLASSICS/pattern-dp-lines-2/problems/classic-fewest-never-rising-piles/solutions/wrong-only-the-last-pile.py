import sys
from bisect import bisect_left


def min_piles(h):
    return 1 + sum(1 for a, b in zip(h, h[1:]) if b > a)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(min_piles(data[1:]))


main()
