import sys
from itertools import product


def main():
    n, m = map(int, sys.stdin.read().split())
    total = 0
    for queue in product(range(1, m + 1), repeat=n):
        load = [0, 0, 0]
        for x in queue:
            load[load.index(min(load))] += x
        total += max(load)
    print(total % 1000000007)


main()
