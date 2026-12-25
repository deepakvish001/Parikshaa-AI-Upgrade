import sys
from itertools import product


def main():
    m, g, k = map(int, sys.stdin.read().split())
    seen = set()
    groups = 0
    for pattern in product(range(k), repeat=m):
        if pattern in seen:
            continue
        groups += 1
        now = pattern
        while now not in seen:
            seen.add(now)
            after = [0] * m
            for x in range(m):
                after[g * x % m] = now[x]
            now = tuple(after)
    print(groups % (10**9 + 7))


main()
