import sys


def main():
    n, x = map(int, sys.stdin.read().split())
    seen = 0
    for order in itertools.permutations(range(1, n + 1)):
        if all(bell != hook for hook, bell in enumerate(order, 1)):
            seen += 1
            if seen == x:
                print(*order)
                return
    print(-1)


import itertools

main()
