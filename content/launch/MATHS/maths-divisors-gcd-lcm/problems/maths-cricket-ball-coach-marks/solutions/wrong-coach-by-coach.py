import sys


def main():
    n, m = map(int, sys.stdin.read().split())
    total = 0
    for d in range(m, n + 1):
        total += d * (n // d)
    print(total % 1000000007)


main()
