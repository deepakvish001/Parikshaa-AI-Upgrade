import sys


def search_order(r, c, sr, sc):
    # Return a list of (row, column) pairs, rows and columns from 1.
    tiles = [(sr, sc)]
    i, j, d, length = sr, sc, 0, 1
    while length <= max(r, c):
        di, dj = ((0, 1), (1, 0), (0, -1), (-1, 0))[d % 4]  # viz: leg
        if di == 0:
            if 1 <= i <= r:
                if dj == 1:
                    cols = range(max(j + 1, 1), min(j + length, c) + 1)
                else:
                    cols = range(min(j - 1, c), max(j - length, 1) - 1, -1)
                tiles.extend((i, y) for y in cols)
        elif 1 <= j <= c:
            if di == 1:
                rows = range(max(i + 1, 1), min(i + length, r) + 1)
            else:
                rows = range(min(i - 1, r), max(i - length, 1) - 1, -1)
            tiles.extend((x, j) for x in rows)
        i += di * length
        j += dj * length
        d += 1
        if d % 2 == 0:
            length += 1
    return tiles


def main():
    r, c, sr, sc = map(int, sys.stdin.read().split())
    for row, col in search_order(r, c, sr, sc):
        print(row, col)


main()
