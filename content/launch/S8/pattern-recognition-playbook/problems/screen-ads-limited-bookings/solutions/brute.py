import sys
from itertools import combinations


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k, g = d[:3]
    ads = [tuple(d[3 + 3 * i:6 + 3 * i]) for i in range(n)]
    best = 0
    for size in range(1, min(k, n) + 1):
        for pick in combinations(ads, size):
            row = sorted(pick)
            if all(row[i][0] >= row[i - 1][1] + g for i in range(1, size)):
                best = max(best, sum(a[2] for a in row))
    print(best)


main()
