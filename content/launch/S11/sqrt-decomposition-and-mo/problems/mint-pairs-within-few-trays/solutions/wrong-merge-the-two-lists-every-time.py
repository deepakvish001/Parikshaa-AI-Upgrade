import sys
from bisect import bisect_right
from itertools import accumulate, repeat
from math import isqrt
from operator import sub


def mint_pairs(n, D, mint, a, b):
    # mint is 0-based: mint[i] is the mint of tray i. Return one count for each question (a[k], b[k]).
    limit = max(isqrt(n), 1) if n < 100 else 150
    trays = [[] for _ in range(n + 1)]
    for i, m in enumerate(mint):
        trays[m].append(i)
    after, ahead = {}, {}
    out = []
    for x, y in zip(a, b):
        first, second = trays[x], trays[y]
        if len(first) > 10 ** 9:
            if x not in after:
                seen = list(accumulate((m == x for m in mint), initial=0))
                windows = map(sub, seen[:n], [0] * D + seen)
                table = [0] * (n + 1)
                for m, inside in zip(mint, windows):
                    table[m] += inside
                after[x] = table
            total = after[x][y]
        elif len(second) > 10 ** 9:
            if y not in ahead:
                seen = list(accumulate((m == y for m in mint), initial=0))
                windows = map(sub, seen[D + 1:] + [seen[n]] * D, seen[1:])
                table = [0] * (n + 1)
                for m, inside in zip(mint, windows):
                    table[m] += inside
                ahead[y] = table
            total = ahead[y][x]
        else:
            total = 0
            low = high = 0
            for i in first:
                while low < len(second) and second[low] <= i:
                    low += 1
                while high < len(second) and second[high] <= i + D:
                    high += 1
                total += high - low
        out.append(total)  # viz: ask
    return out


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q, D = next(data), next(data), next(data)
    mint = [next(data) for _ in range(n)]
    a, b = [], []
    for _ in range(q):
        a.append(next(data))
        b.append(next(data))
    print(*mint_pairs(n, D, mint, a, b), sep="\n")


main()
