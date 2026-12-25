import sys
from itertools import combinations_with_replacement


def main():
    n, k, total = map(int, sys.stdin.read().split())
    for top in range(total + 1):
        for c in combinations_with_replacement(range(top + 1), n):
            have = set(c)
            low = 0
            while low in have:
                low += 1
            if low == k and sum(c) == total:
                print(c[-1])
                print(*c)
                return
    print(-1)


main()
