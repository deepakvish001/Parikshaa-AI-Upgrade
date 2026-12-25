import sys
from math import gcd


def good_bench(R, C, wet, dead):
    # Return (p, q): the probability that a random bench is good.
    bad_rows = set()
    for row in wet:
        bad_rows.add(row)  # viz: row
    bad_columns = set()
    for column in dead:
        bad_columns.add(column)  # viz: column
    a = sum(1 for i in range(len(wet)) if i == 0 or wet[i] != wet[i - 1])
    b = sum(1 for i in range(len(dead)) if i == 0 or dead[i] != dead[i - 1])
    good = max(0, R - a) * max(0, C - b)
    total = R * C
    g = gcd(good, total)
    return good // g, total // g


def main():
    data = list(map(int, sys.stdin.read().split()))
    R, C, m, k = data[:4]
    print(*good_bench(R, C, data[4:4 + m], data[4 + m:]))


main()
