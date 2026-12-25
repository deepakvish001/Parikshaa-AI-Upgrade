import sys
from itertools import permutations


def main():
    n, total = map(int, sys.stdin.read().split())
    for order in permutations(range(n, 0, -1)):
        on, run, got = set(), 0, 0
        for stone in order:
            on.add(stone)
            while run + 1 in on:
                run += 1
            got += run
        if got == total:
            print(*order)
            return
    print(-1)


main()
