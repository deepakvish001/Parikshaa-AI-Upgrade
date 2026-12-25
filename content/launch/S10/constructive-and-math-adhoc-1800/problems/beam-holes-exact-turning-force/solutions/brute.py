import sys
from itertools import permutations


def main():
    n, t = map(int, sys.stdin.read().split())
    for order in permutations(range(1, n + 1)):
        total = 0
        for i in range(n):
            total += (i + 1) * order[i]
        if total == t:
            print(*order)
            return
    print(-1)


main()
