import sys
from collections import Counter
from itertools import product


def main():
    n, m, k = map(int, sys.stdin.read().split())
    total = 0
    for shelf in product(range(k), repeat=n):
        seen = Counter(shelf[i:i + m] for i in range(n - m + 1))
        total += sum(1 for times in seen.values() if times == 1)
    print(total % 1000000007)


main()
