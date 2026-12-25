import sys
from itertools import permutations


def main():
    n, m, r = map(int, sys.stdin.read().split())
    total = 0
    for order in permutations(range(n)):
        home = 0
        for stand in range(n):
            if order[stand] == stand and stand < m:
                home += 1
        if home == r:
            total += 1
    print(total % 1000000007)


main()
