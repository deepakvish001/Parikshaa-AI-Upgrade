import sys


def main():
    n, size = map(int, sys.stdin.read().split())

    def go(at, after_lamp):
        if at == n:
            return 1
        total = go(at + 1, False)
        if not after_lamp and at + size <= n:
            total += go(at + size, True)
        return total

    print(go(0, False) % 1000000007)


main()
