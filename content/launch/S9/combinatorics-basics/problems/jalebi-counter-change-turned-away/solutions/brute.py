import sys
from itertools import combinations


def main():
    n, m, f = map(int, sys.stdin.read().split())
    total = 0
    for places in combinations(range(n + m), m):
        twenty = set(places)
        drawer = f
        for i in range(n + m):
            if i not in twenty:
                drawer += 1
            elif drawer > 0:
                drawer -= 1
            else:
                total += 1
    print(total % 1000000007)


main()
