import sys
from itertools import permutations


def main():
    n, L = map(int, sys.stdin.read().split())
    total = 0
    for took in permutations(range(n)):
        seen = [False] * n
        good = True
        for start in range(n):
            if seen[start]:
                continue
            at, size = start, 0
            while not seen[at]:
                seen[at] = True
                at = took[at]
                size += 1
            if size < L:
                good = False
        if good:
            total += 1
    print(total % 1000000007)


main()
