import sys


def batter_cups(n, a, b, p, q):
    if n == 1:
        return a
    before, last = a, b
    for day in range(3, n + 1):
        before, last = last, (p * last + q * before) % 1000000007  # viz: day
    return last


def main():
    n, a, b, p, q = map(int, sys.stdin.read().split())
    print(batter_cups(n, a, b, p, q))


main()
