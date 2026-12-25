import sys


def mark_total(n, m):
    mod = 1000000007
    total = 0
    d = 1
    while d <= n:
        q = n // d
        last = n // q
        block = (d + last) * (last - d + 1) // 2
        if last >= m:
            total = (total + block * q) % mod  # viz: block
        d = last + 1
    return total


def main():
    n, m = map(int, sys.stdin.read().split())
    print(mark_total(n, m))


main()
