import sys


def main():
    sys.setrecursionlimit(300000)
    n, a, b = map(int, sys.stdin.read().split())

    def go(length, colour, run):
        if length == n:
            return 1
        total = 0
        for nxt, limit in ((0, a), (1, b)):
            size = run + 1 if nxt == colour else 1
            if size <= limit:
                total += go(length + 1, nxt, size)
        return total

    print(go(0, -1, 0) % 1000000007)


main()
