import sys
from itertools import product


def main():
    n, k = map(int, sys.stdin.read().split())
    seen = set()
    found = 0
    for loop in product(range(k), repeat=n):
        if loop in seen:
            continue
        found += 1
        for r in range(n):
            turned = loop[r:] + loop[:r]
            for s in range(k):
                seen.add(tuple((x + s) % k for x in turned))
    print(found % 1000000007)


main()
