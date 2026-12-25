import sys


def walk(at, n, r, y, p, q, last, empty):
    if at == n:
        return 1 if r == 0 and y == 0 else 0
    total = walk(at + 1, n, r, y, p, q, last, empty + 1)
    if r and not (last == 1 and empty < p):
        total += walk(at + 1, n, r - 1, y, p, q, 1, 0)
    if y and not (last == 2 and empty < q):
        total += walk(at + 1, n, r, y - 1, p, q, 2, 0)
    return total


def main():
    n, r, y, p, q = map(int, sys.stdin.read().split())
    print(walk(0, n, r, y, p, q, 0, 0) % 1000000007)


main()
