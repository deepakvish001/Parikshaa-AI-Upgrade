import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    boss = [0, 0] + data[2:]
    total = 0
    for order in itertools.permutations(range(1, n + 1)):
        close = 0
        for x, y in zip(order, order[1:]):
            if boss[x] == y or boss[y] == x:
                close += 1
        total += close == m
    print(total % 998244353)


import itertools

main()
