import sys


def count_lineups(a, b):
    # a singers and b drummers. Return the number of splits modulo 1000000007.
    mod = 1000000007
    row = [1]
    first = second = None
    for n in range(1, max(a, b) + 1):
        row = [0] + [(k * x + y) % mod for k, x, y in zip(range(1, n), row[1:], row)] + [1]  # viz: row
        if n == a:
            first = row
        if n == b:
            second = row
    total, ways = 0, 1
    for k in range(1, min(a, b) + 1):
        ways = ways * k % mod
        total = (total + ways * first[k] % mod * second[k]) % mod  # viz: add
    return total


def main():
    a, b = map(int, sys.stdin.read().split())
    print(count_lineups(a, b))


main()
