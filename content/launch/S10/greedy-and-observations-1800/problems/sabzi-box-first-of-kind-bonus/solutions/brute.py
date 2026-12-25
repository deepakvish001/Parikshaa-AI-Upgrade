import sys
from itertools import combinations


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, k = d[:3]
    bonus = d[3:3 + m]
    items = [(d[3 + m + 2 * i], d[4 + m + 2 * i]) for i in range(n)]
    best = 0
    for box in combinations(items, k):
        score = sum(v for _, v in box) + sum(bonus[t - 1] for t in {t for t, _ in box})
        best = max(best, score)
    print(best)


main()
