import sys


def main():
    n, a, b = map(int, sys.stdin.read().split())
    print(sum(1 for v in range(a, n + 1, a) if v % b == 0))


main()
