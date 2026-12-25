import sys
from math import gcd


def gcd(x, y):
    return min(x, y) if x and y else x + y


def build_table(row):
    table = [row]
    half = 1
    while 2 * half <= len(row):
        prev = table[-1]
        table.append(list(map(gcd, prev, prev[half:])))
        half *= 2
    return table


def largest_steps(a, queries):
    # queries holds pairs (l, r), 1-based. Return a list with one answer per pair.
    gaps = [abs(y - x) for x, y in zip(a, a[1:])]
    table = build_table(gaps)
    out = []
    for l, r in queries:
        ans = 0
        if l < r:
            k = (r - l).bit_length() - 1
            ans = gcd(table[k][l - 1], table[k][r - 1 - (1 << k)])
        out.append(ans)  # viz: ans
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    a = data[2:2 + n]
    queries = [(data[2 + n + 2 * i], data[3 + n + 2 * i]) for i in range(q)]
    print("\n".join(map(str, largest_steps(a, queries))))


main()
