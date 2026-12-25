import sys


def main():
    n, m = map(int, sys.stdin.read().split())
    grid = [["."] * (2 * n - 1) for _ in range(n)]
    card = 1
    for r in range(n):
        if r % 2 == 0:
            col, step = n - 1 - r, 2
        else:
            col, step = n - 1 + r, -2
        for _ in range(r + 1):
            grid[r][col] = str(card)
            col += step
            card = 1 if card == m else card + 1
    for row in grid:
        print("".join(row))


main()
