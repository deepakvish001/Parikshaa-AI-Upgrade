import sys
from itertools import permutations


def main():
    n, m, k = map(int, sys.stdin.read().split())
    for line in permutations(range(1, n + 1)):
        top, seen, total = 0, 0, 0
        for h in line:
            if h > top:
                top = h
                seen += 1
                total += h
        if seen == m and total == k:
            print(*line)
            return
    print(-1)


main()
