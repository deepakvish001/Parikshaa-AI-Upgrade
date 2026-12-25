import sys
from itertools import product


def main():
    data = list(map(int, sys.stdin.read().split()))
    total = 0
    for heights in product(*[range(1, x + 1) for x in data[1:]]):
        if heights.count(max(heights)) == 1:
            total += 1
    print(total % 1000000007)


main()
