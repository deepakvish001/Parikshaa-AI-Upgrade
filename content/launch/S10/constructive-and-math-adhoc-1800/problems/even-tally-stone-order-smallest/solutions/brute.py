import sys
from itertools import permutations


def main():
    n, q = map(int, sys.stdin.read().split())
    for p in permutations(range(1, n + 1)):
        total = even = 0
        for x in p:
            total += x
            even += total % 2 == 0
        if even == q:
            print(*p)
            return
    print(-1)


main()
