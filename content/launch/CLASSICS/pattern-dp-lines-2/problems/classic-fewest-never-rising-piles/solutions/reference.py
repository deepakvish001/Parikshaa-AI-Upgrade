import sys
from bisect import bisect_left


def min_piles(h):
    tops = []
    for x in h:
        i = bisect_left(tops, x)
        if i == len(tops):
            tops.append(x)
        else:
            tops[i] = x
        last = i  # viz: place
    return len(tops)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(min_piles(data[1:]))


main()
