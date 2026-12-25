import sys
import itertools


def main():
    n, k = map(int, sys.stdin.read().split())
    total = 0
    for plan in itertools.product(range(k), repeat=n):
        if any(plan[i] == plan[i + 1] for i in range(n - 1)):
            total += 1
    print(total % 1000000007)


main()
