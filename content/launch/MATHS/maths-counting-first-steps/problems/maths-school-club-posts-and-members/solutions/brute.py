import sys
import itertools


def main():
    n, k, d = map(int, sys.stdin.read().split())
    total = 0
    if k <= n:
        for posts in itertools.permutations(range(n), d):
            rest = [s for s in range(n) if s not in posts]
            for _plain in itertools.combinations(rest, k - d):
                total += 1
    print(total % 1000000007)


main()
