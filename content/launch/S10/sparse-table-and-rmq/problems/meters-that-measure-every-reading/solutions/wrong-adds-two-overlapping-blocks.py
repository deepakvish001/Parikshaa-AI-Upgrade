import sys
from math import gcd
from bisect import bisect_left, bisect_right


def build_table(row):
    table = [row]
    half = 1
    while 2 * half <= len(row):
        prev = table[-1]
        table.append(list(map(gcd, prev, prev[half:])))
        half *= 2
    return table


def base_count(c, queries):
    # queries holds pairs (l, r), 1-based. Return a list with one count per pair.
    table = build_table(c)
    where = {}
    for i, x in enumerate(c, 1):
        where.setdefault(x, []).append(i)
    out = []
    for l, r in queries:
        k = (r - l + 1).bit_length() - 1
        g = gcd(table[k][l - 1], table[k][r - (1 << k)])
        spots = where.get(g, [])
        ans = 0
        starts = [l] if r - l + 1 == 1 << k else [l, r - (1 << k) + 1]
        for s in starts:
            ans += bisect_right(spots, s + (1 << k) - 1) - bisect_left(spots, s)
        out.append(ans)  # viz: ans
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    c = data[2:2 + n]
    queries = [(data[2 + n + 2 * i], data[3 + n + 2 * i]) for i in range(q)]
    print("\n".join(map(str, base_count(c, queries))))


main()
