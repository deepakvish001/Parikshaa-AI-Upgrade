import sys


def main():
    rows, cols, moves, r, c = map(int, sys.stdin.readline().split())

    def go(x, y, left):
        if x < 1 or y < 1 or x > rows or y > cols:
            return 1
        if left == 0:
            return 0
        return go(x - 1, y, left - 1) + go(x + 1, y, left - 1) + go(x, y - 1, left - 1) + go(x, y + 1, left - 1)

    print(go(r, c, moves) % 1000000007)


main()
