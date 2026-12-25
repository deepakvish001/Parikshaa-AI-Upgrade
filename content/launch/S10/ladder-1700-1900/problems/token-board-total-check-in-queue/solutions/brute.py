import sys
from itertools import accumulate, permutations


def main():
    n, s = map(int, sys.stdin.read().split())
    if s > n * n or s < n * (n + 1) // 2:
        print(-1)
        return
    for order in permutations(range(1, n + 1)):
        if sum(accumulate(order, max)) == s:
            print(*order)
            return
    print(-1)


main()
