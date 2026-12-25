import sys
from itertools import product


def main():
    n, k, t = map(int, sys.stdin.read().split())
    good = 0
    for throw in product(range(1, k + 1), repeat=n):
        if sum(throw) == t:
            good += 1
    print(good % 998244353)


main()
