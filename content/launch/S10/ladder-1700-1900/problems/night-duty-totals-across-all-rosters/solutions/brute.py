import sys
from itertools import product

M = 998244353


def main():
    data = list(map(int, sys.stdin.read().split()))
    D, A, m = data[0], data[1], data[2]
    fixed = [(data[3 + 2 * j], data[4 + 2 * j]) for j in range(m)]
    count = total = 0
    for roster in product(range(3), repeat=D):
        if any(roster[x - 1] != t for x, t in fixed):
            continue
        streak, before, good = 0, 0, True
        for kind in roster:
            streak = streak + 1 if kind else 0
            if streak > A or (before == 2 and kind == 1):
                good = False
            before = kind
        if good:
            count += 1
            total += roster.count(2)
    print(count % M, total % M)


main()
