import sys


def main():
    n, max_rows, max_cols = map(int, sys.stdin.read().split())
    total = 0
    for rows in range(1, min(n, max_rows) + 1):
        if n % rows == 0 and n // rows <= max_cols:
            total += 1
    print(total)


main()
