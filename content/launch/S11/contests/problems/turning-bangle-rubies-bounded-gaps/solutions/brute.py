import sys
from itertools import combinations


def main():
    n, m, a, b = map(int, sys.stdin.read().split())
    seen = set()
    for spots in combinations(range(n), m):
        gaps = [(spots[(i + 1) % m] - spots[i] - 1) % n for i in range(m)]
        if all(a <= g <= b for g in gaps):
            seen.add(min(tuple(sorted((p + r) % n for p in spots)) for r in range(n)))
    print(len(seen) % 998244353)


main()
