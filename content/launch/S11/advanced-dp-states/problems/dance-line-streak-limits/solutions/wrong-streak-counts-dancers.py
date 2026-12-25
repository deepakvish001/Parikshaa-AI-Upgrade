import sys
from itertools import accumulate
from operator import add

MOD = 1000000007


def count_lines(n, a, b):
    if n == 1:
        return 1
    a, b = a - (a > 2), b - (b > 2)
    up = [[0, 1]] + [[0, 0] for _ in range(a - 1)]
    down = [[1, 0]] + [[0, 0] for _ in range(b - 1)]
    for size in range(3, n + 1):
        all_up, all_down = up[0], down[0]
        for row in up[1:]:
            all_up = list(map(add, all_up, row))
        for row in down[1:]:
            all_down = list(map(add, all_down, row))
        new_up = [[x % MOD for x in accumulate(row, initial=0)] for row in [all_down] + up[:-1]]  # viz: rise
        new_down = []
        for row in [all_up] + down[:-1]:
            before = list(accumulate(row, initial=0))
            new_down.append([(before[-1] - x) % MOD for x in before])  # viz: fall
        up, down = new_up, new_down
    return sum(map(sum, up + down)) % MOD


def main():
    n, a, b = map(int, sys.stdin.read().split())
    print(count_lines(n, a, b))


main()
