import sys


def main():
    n, s = map(int, sys.stdin.read().split())
    if s == 2 * n - 2:
        print(*range(1, n + 1))
    else:
        print(-1)


main()
