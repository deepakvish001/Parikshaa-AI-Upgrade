import sys
from itertools import permutations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[1]
    requests = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    total = 0
    for order in permutations(requests):
        busy = set()
        for l, r in order:
            days = set(range(l, r + 1))
            if not days & busy:
                busy |= days
                total += 1
    print(total % 1000000007)


main()
