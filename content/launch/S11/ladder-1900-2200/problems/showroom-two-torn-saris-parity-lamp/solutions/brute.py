import sys


def main():
    n, a, b = map(int, sys.stdin.read().split())
    print(*[i for i in range(1, n + 1) if i == a or i == b])


main()
