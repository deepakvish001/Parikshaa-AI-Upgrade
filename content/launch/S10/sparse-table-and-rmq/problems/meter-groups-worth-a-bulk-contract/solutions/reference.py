import sys
from math import gcd


def count_groups(a, t):
    # Return the number of groups whose gcd times length is at least t.
    blocks = []
    total = 0
    for r, x in enumerate(a):
        fresh = []
        for g, first, last in blocks + [[x, r, r]]:
            h = gcd(g, x)
            if fresh and fresh[-1][0] == h:
                fresh[-1][2] = last
            else:
                fresh.append([h, first, last])
        blocks = fresh
        for g, first, last in blocks:
            need = (t + g - 1) // g
            limit = min(last, r - need + 1)
            if limit >= first:
                total += limit - first + 1
        found = total  # viz: add
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, t = data[0], data[1]
    print(count_groups(data[2:2 + n], t))


main()
