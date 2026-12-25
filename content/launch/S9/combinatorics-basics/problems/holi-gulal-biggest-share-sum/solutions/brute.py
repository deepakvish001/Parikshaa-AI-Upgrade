import sys


def walk(left, groups, top):
    if groups == 1:
        return max(top, left)
    return sum(walk(left - give, groups - 1, max(top, give)) for give in range(left + 1))


def main():
    n, k = map(int, sys.stdin.read().split())
    print(walk(n, k, 0) % 1000000007)


main()
