import sys


def count_shapes(n, max_rows, max_cols):
    total = 0
    d = 1
    while d * d <= n:
        if n % d == 0:  # viz: try
            e = n // d
            if d <= max_rows and e <= max_cols:
                total += 1
            if d != e and e <= max_rows and d <= max_cols:
                total += 1
        d += 1
    return total


def main():
    n, max_rows, max_cols = map(int, sys.stdin.read().split())
    print(count_shapes(n, max_rows, max_cols))


main()
