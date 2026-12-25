import sys


def main():
    from itertools import permutations
    n, s = map(int, sys.stdin.read().split())
    for rest in permutations(range(2, n + 1)):
        order = (1,) + rest
        if sum(abs(order[i] - order[i - 1]) for i in range(n)) == s:
            print(*order)
            return
    print(-1)


main()
