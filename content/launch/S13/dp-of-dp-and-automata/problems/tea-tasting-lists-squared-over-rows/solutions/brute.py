import sys
from itertools import product


def main():
    n, k = map(int, sys.stdin.read().split())
    total = 0
    for row in product(range(k), repeat=n):
        lists = {()}
        for kind in row:
            lists |= {one + (kind,) for one in lists}
        total += len(lists) ** 2
    print(total % 1000000007)


main()
