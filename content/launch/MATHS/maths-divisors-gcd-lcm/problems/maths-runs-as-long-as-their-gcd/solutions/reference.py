import sys
from math import gcd


def count_runs(a):
    total = 0
    groups = []  # (gcd, smallest first day with it), gcds increasing
    for r, x in enumerate(a):
        fresh = []
        for g, first in groups:
            h = gcd(g, x)
            if not fresh or fresh[-1][0] != h:
                fresh.append((h, first))
        if not fresh or fresh[-1][0] != x:
            fresh.append((x, r))
        groups = fresh
        for i, (g, first) in enumerate(groups):
            end = groups[i + 1][1] - 1 if i + 1 < len(groups) else r
            start = r - g + 1
            if first <= start <= end:  # viz: check
                total += 1
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 1]]
    print(count_runs(a))


main()
