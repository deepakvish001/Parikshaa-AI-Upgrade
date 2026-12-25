import sys
from functools import lru_cache


@lru_cache(maxsize=None)
def wins(row):
    for i in range(len(row) - 1):
        if row[i] == row[i + 1] and not wins(row[:i] + row[i + 2:]):
            return True
    return False


def left_over(row):
    for i in range(len(row) - 2, -1, -1):
        if row[i] == row[i + 1]:
            return left_over(row[:i] + row[i + 2:])
    return len(row)


def main():
    row = sys.stdin.readline().strip()
    print("Tara" if wins(row) else "Kabir", left_over(row))


main()
