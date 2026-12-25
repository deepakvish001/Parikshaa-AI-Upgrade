import sys
from itertools import product


def main():
    n, k, p, q = map(int, sys.stdin.read().split())
    good = 0
    for jingle in product(range(k), repeat=n):
        ok = True
        for i in range(p + q):
            if jingle.count(i) % 2 != (0 if i < p else 1):
                ok = False
                break
        good += ok
    print(good % 1000000007)


main()
