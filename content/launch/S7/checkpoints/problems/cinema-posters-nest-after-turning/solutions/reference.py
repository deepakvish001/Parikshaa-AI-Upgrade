import sys


def longest_nest(a, b):
    posters = sorted(((min(x, y), max(x, y)) for x, y in zip(a, b)), key=lambda p: (p[0], -p[1]))
    tail = []
    for short, long_side in posters:
        at = bisect.bisect_left(tail, long_side)
        tail[at:at + 1] = [long_side]  # viz: place
    return len(tail)


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(longest_nest(data[1::2], data[2::2]))


import bisect

main()
