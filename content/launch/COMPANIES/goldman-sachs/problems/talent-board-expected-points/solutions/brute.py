import sys
from itertools import permutations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[:2]
    mod = 10**9 + 7
    total = 0
    count = 0
    for order in permutations(data[2:]):
        count += 1
        for i, x in enumerate(order):
            if sum(1 for y in order[:i] if y >= x) < k:
                total += x
    print(total % mod * pow(count, mod - 2, mod) % mod)


main()
