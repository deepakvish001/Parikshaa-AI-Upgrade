import sys
from itertools import combinations


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k, g = d[:3]
    a = d[3:]
    best = None
    for pick in combinations(range(n), k):
        if all(pick[i + 1] - pick[i] >= g for i in range(k - 1)):
            row = [a[i] for i in pick]
            if best is None or row > best:
                best = row
    if best is None:
        print(-1)
    else:
        print(*best)


main()
