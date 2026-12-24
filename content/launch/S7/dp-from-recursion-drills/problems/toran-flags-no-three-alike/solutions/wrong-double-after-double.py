import sys


def toran_ways(n, m):
    single, double = m, 0
    for flag in range(2, n + 1):
        single, double = (single + double) * (m - 1) % 1000000007, single + double  # viz: flag
    return (single + double) % 1000000007


def main():
    n, m = map(int, sys.stdin.read().split())
    print(toran_ways(n, m))


main()
