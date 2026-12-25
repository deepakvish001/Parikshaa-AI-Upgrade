import sys
from itertools import permutations


def main():
    v = list(map(int, sys.stdin.read().split()))
    n = v[0]
    deals = [(v[1 + 2 * i], v[2 + 2 * i]) for i in range(n)]
    best = None
    for order in permutations(range(n)):
        for skip in range(-1, n):
            money, start = 0, 0
            for i in order:
                if i != skip:
                    start = max(start, deals[i][0] - money)
                    money += deals[i][1]
            if best is None or start < best:
                best = start
    print(best)


main()
