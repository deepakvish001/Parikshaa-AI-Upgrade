import sys


def main():
    n, d, m = map(int, sys.stdin.read().split())
    total = 0
    for top in range(m, n + 1):
        row, used, rows = top, 0, 0
        while used < n:
            used += row
            row += d
            rows += 1
        if used == n and rows >= 2:
            total += 1
    print(total)


main()
