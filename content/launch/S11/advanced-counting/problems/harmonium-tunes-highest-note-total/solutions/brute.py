import sys
from itertools import combinations


def main():
    a, b = map(int, sys.stdin.read().split())
    total = 0
    for ups in combinations(range(a + b), a):
        chosen = set(ups)
        height = best = 0
        for beat in range(a + b):
            height += 1 if beat in chosen else -1
            best = max(best, height)
        total += best
    print(total % 1000000007)


main()
