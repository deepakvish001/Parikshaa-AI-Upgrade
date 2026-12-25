import sys
from bisect import bisect_left


def min_piles(h):
    tops = []
    for x in h:
        i = bisect_left(tops, x)
        tops[i:i + 1] = [x]  # viz: place
    return len(tops)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(min_piles(data[1:]))


main()
