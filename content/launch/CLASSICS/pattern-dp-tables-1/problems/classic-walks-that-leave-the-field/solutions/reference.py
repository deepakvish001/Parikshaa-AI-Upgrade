import sys


def count_escapes(rows, cols, moves, r, c):
    # r and c are numbered from 1. Return the number of walks modulo 1000000007.
    mod = 1000000007
    ways = [[0] * cols for _ in range(rows)]
    ways[r - 1][c - 1] = 1
    total = 0
    for step in range(moves):
        fresh = [[0] * cols for _ in range(rows)]
        for x in range(rows):
            for y in range(cols):
                here = ways[x][y]
                if not here:
                    continue
                for a, b in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
                    if 0 <= a < rows and 0 <= b < cols:
                        fresh[a][b] = (fresh[a][b] + here) % mod
                    else:
                        total = (total + here) % mod  # viz: out
        ways = fresh
    return total


def main():
    rows, cols, moves, r, c = map(int, sys.stdin.readline().split())
    print(count_escapes(rows, cols, moves, r, c))


main()
