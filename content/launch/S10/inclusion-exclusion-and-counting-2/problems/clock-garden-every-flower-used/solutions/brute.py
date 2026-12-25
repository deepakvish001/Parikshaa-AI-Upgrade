import sys
from itertools import product


def main():
    n, k = map(int, sys.stdin.read().split())
    total = 0
    for plan in product(range(k), repeat=n):
        if len(set(plan)) != k:
            continue
        if all(plan[i] != plan[i - 1] for i in range(n)):
            total += 1
    print(total % 1000000007)


main()
